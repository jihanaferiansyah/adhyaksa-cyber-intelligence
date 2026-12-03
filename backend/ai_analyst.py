
import os
import asyncio

from dotenv import load_dotenv
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from google import genai

load_dotenv()

router = APIRouter()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")


class AnalysisRequest(BaseModel):
    indicator: str
    type: str = "Unknown"
    score: int = 0
    risk: str = "UNKNOWN"
    source: str = "Unknown"
    evidence: list[str] = []
    stats: dict = {}


@router.post("/api/ai/analyze")
async def analyze_threat(request: AnalysisRequest):

    if not GEMINI_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="Gemini API key is not configured."
        )

    client = genai.Client(api_key=GEMINI_API_KEY)

    prompt = f"""
You are ADHYAKSA CYBER INTELLIGENCE AI Analyst,
an assistant for authorized defensive cyber threat investigation.

Analyze only the supplied threat intelligence data.

INVESTIGATION DATA:
Indicator: {request.indicator}
Type: {request.type}
Risk Score: {request.score}/100
Risk Level: {request.risk}
Data Source: {request.source}
Detection Statistics: {request.stats}
Evidence: {request.evidence}

Provide your analysis in Indonesian using these sections:

1. EXECUTIVE SUMMARY
Summarize the findings.

2. THREAT ASSESSMENT
Explain the risk level and its meaning.

3. EVIDENCE ANALYSIS
Interpret the supplied evidence and detection statistics.

4. POTENTIAL IMPACT
Explain possible impacts if the indicator is malicious.
Do not claim an impact has occurred without evidence.

5. RECOMMENDED INVESTIGATION
Give practical, authorized defensive investigation steps.

6. CONFIDENCE AND LIMITATIONS
Explain what the available data supports and what remains unknown.

IMPORTANT RULES:
- Do not invent scan results, threat actors, malware families,
  incidents, or attribution.
- Do not claim to have performed additional scans.
- Distinguish confirmed evidence from analytical assumptions.
- A single vendor detection does not automatically prove
  an indicator is malicious.
- Explain uncertainty clearly.
- Give defensive recommendations only.
"""

    try:
        response = await asyncio.to_thread(
            client.models.generate_content,
            model=GEMINI_MODEL,
            contents=prompt
        )

        analysis = response.text

        if not analysis:
            raise HTTPException(
                status_code=502,
                detail="Gemini returned an empty analysis."
            )

        return {
            "success": True,
            "engine": "Gemini AI",
            "model": GEMINI_MODEL,
            "indicator": request.indicator,
            "analysis": analysis
        }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=502,
            detail=f"AI analysis failed: {type(error).__name__}: {str(error)}"
        )
