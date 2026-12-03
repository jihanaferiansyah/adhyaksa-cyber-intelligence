import os
import re
import ipaddress


import httpx
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from ai_analyst import router as ai_router

# =========================
# CONFIGURATION
# =========================

load_dotenv()

VIRUSTOTAL_API_KEY = os.getenv("VIRUSTOTAL_API_KEY")
VT_BASE_URL = "https://www.virustotal.com/api/v3"

app = FastAPI(
    title="ADHYAKSA CYBER INTELLIGENCE API",
    description="Cyber Threat Intelligence Investigation API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ai_router)

# =========================
# ROOT & HEALTH CHECK
# =========================

@app.get("/")
def root():
    return {
        "app": "ADHYAKSA CYBER INTELLIGENCE",
        "status": "online",
        "mode": "development"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "backend": "online",
        "engine": "ready"
    }


# =========================
# SIMULATION DATA
# =========================

SIMULATION_DATA = {
    "185.220.101.45": {
        "indicator": "185.220.101.45",
        "type": "IP Address",
        "score": 95,
        "risk": "CRITICAL",
        "classification": "Suspicious Infrastructure",
        "source": "Simulation Dataset",
        "evidence": [
            "Synthetic abuse reports detected",
            "Suspicious infrastructure simulation"
        ],
        "recommendations": [
            "Review related network traffic",
            "Validate with additional intelligence sources"
        ]
    },
    "8.8.8.8": {
        "indicator": "8.8.8.8",
        "type": "IP Address",
        "score": 5,
        "risk": "LOW",
        "classification": "Clean Simulation Entry",
        "source": "Simulation Dataset",
        "evidence": [
            "Included in clean simulation dataset"
        ],
        "recommendations": [
            "Verify against external intelligence sources"
        ]
    }
}


# =========================
# SIMULATION LOOKUP
# =========================

@app.get("/api/lookup/{indicator}")
def lookup_indicator(indicator: str):

    result = SIMULATION_DATA.get(indicator)

    if result:
        return {
            "found": True,
            "mode": "simulation",
            "data": result
        }

    return {
        "found": False,
        "mode": "simulation",
        "message": "Indicator not found in simulation dataset"
    }


# =========================
# LIVE VIRUSTOTAL LOOKUP
# =========================

@app.get("/api/live-lookup/{indicator}")
async def live_lookup(indicator: str):

    if not VIRUSTOTAL_API_KEY:
        return {
            "found": False,
            "mode": "live",
            "message": "VirusTotal API key is not configured."
        }

    headers = {
        "x-apikey": VIRUSTOTAL_API_KEY
    }

    # DETECT INDICATOR TYPE
    try:
        ipaddress.ip_address(indicator)
        endpoint = f"{VT_BASE_URL}/ip_addresses/{indicator}"
        indicator_type = "IP Address"

    except ValueError:

        if re.fullmatch(
            r"[a-fA-F0-9]{32}|[a-fA-F0-9]{40}|[a-fA-F0-9]{64}",
            indicator
        ):
            endpoint = f"{VT_BASE_URL}/files/{indicator}"
            indicator_type = "File Hash"

        else:
            endpoint = f"{VT_BASE_URL}/domains/{indicator}"
            indicator_type = "Domain"

    # REQUEST VIRUSTOTAL
    try:

        async with httpx.AsyncClient(timeout=10) as client:

            response = await client.get(
                endpoint,
                headers=headers
            )

        # ERROR HANDLING
        if response.status_code == 404:
            return {
                "found": False,
                "mode": "live",
                "message": "Indicator not found on VirusTotal."
            }

        if response.status_code == 429:
            return {
                "found": False,
                "mode": "live",
                "message": "VirusTotal API rate limit reached."
            }

        if response.status_code == 401:
            return {
                "found": False,
                "mode": "live",
                "message": "Invalid VirusTotal API key."
            }

        response.raise_for_status()

        # PARSE DATA
        vt_data = response.json()

        attributes = vt_data.get(
            "data", {}
        ).get(
            "attributes", {}
        )

        stats = attributes.get(
            "last_analysis_stats", {}
        )

        malicious = stats.get("malicious", 0)
        suspicious = stats.get("suspicious", 0)
        harmless = stats.get("harmless", 0)
        undetected = stats.get("undetected", 0)

        total = malicious + suspicious + harmless + undetected

        score = round(
            ((malicious + suspicious) / total) * 100
        ) if total else 0

        # RISK CLASSIFICATION
        if malicious >= 5:
            risk = "CRITICAL"

        elif malicious > 0:
            risk = "HIGH"

        elif suspicious > 0:
            risk = "MEDIUM"

        else:
            risk = "LOW"

        # EVIDENCE
        evidence = [
            f"Malicious detections: {malicious}",
            f"Suspicious detections: {suspicious}",
            f"Harmless detections: {harmless}",
            f"Undetected detections: {undetected}"
        ]

        # RECOMMENDATIONS
        if malicious > 0:

            recommendations = [
                "Investigate associated network activity",
                "Review related logs and security alerts",
                "Validate findings with additional intelligence sources"
            ]

        elif suspicious > 0:

            recommendations = [
                "Review indicator context",
                "Validate findings with additional intelligence sources"
            ]

        else:

            recommendations = [
                "No malicious detection reported in this lookup",
                "Continue monitoring and validate context"
            ]

        # RESPONSE
        return {
            "found": True,
            "mode": "live",
            "data": {
                "indicator": indicator,
                "type": indicator_type,
                "score": score,
                "risk": risk,
                "classification": "VirusTotal Detection Summary",
                "source": "VirusTotal API",
                "evidence": evidence,
                "recommendations": recommendations,
                "stats": stats
            }
        }

    # HTTP ERROR
    except httpx.HTTPStatusError as e:

        return {
            "found": False,
            "mode": "live",
            "message": f"HTTP Error: {e.response.status_code}"
        }

    # TIMEOUT ERROR
    except httpx.TimeoutException:

        return {
            "found": False,
            "mode": "live",
            "message": "VirusTotal request timed out."
        }

    # OTHER ERROR
    except Exception as e:

        return {
            "found": False,
            "mode": "live",
            "message": f"{type(e).__name__}: {repr(e)}"
        }