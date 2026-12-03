export const dataset = [
  {
    indicator: '185.220.101.45',
    type: 'IP Address',
    score: 95,
    risk: 'CRITICAL',
    category: 'Suspicious Infrastructure',
    source: 'Simulation Dataset',
    evidence: [
      'Multiple simulated abuse reports detected',
      'Associated with suspicious infrastructure in the test dataset',
      'High risk score assigned by the simulation engine'
    ],
    recommendation: [
      'Review network traffic associated with this indicator',
      'Validate the indicator against additional intelligence sources',
      'Consider restricting communication if confirmed and authorized'
    ]
  },
  {
    indicator: 'secure-login-example.test',
    type: 'Domain',
    score: 82,
    risk: 'HIGH',
    category: 'Phishing Simulation',
    source: 'Simulation Dataset',
    evidence: [
      'Domain matches a simulated phishing scenario',
      'Associated with a credential harvesting test scenario',
      'High risk score assigned by the simulation engine'
    ],
    recommendation: [
      'Review communications referencing this domain',
      'Check whether users accessed the domain',
      'Report and block through authorized security controls if validated'
    ]
  },
  {
    indicator: 'verify-account-example.test',
    type: 'Domain',
    score: 82,
    risk: 'HIGH',
    category: 'Phishing Simulation',
    source: 'Simulation Dataset',
    evidence: [
      'Domain matches a simulated phishing scenario',
      'Associated with a credential harvesting test scenario'
    ],
    recommendation: [
      'Review communications referencing this domain',
      'Check whether users accessed the domain',
      'Report and block through authorized security controls if validated'
    ]
  },
  {
    indicator: 'a8f2c91e5b7d4c6a9f0e2b3d1c8a7e6f',
    type: 'File Hash',
    score: 35,
    risk: 'MEDIUM',
    category: 'Suspicious File Simulation',
    source: 'Simulation Dataset',
    evidence: [
      'Hash matches a suspicious-file training scenario',
      'Classification is based on synthetic test data'
    ],
    recommendation: [
      'Verify the file in an isolated analysis environment',
      'Review endpoint detection logs',
      'Do not execute the file during investigation'
    ]
  },
  {
    indicator: '8.8.8.8',
    type: 'IP Address',
    score: 5,
    risk: 'LOW',
    category: 'No Threat in Simulation',
    source: 'Simulation Dataset',
    evidence: [
      'Indicator is included in the clean test dataset',
      'No simulated abuse reports are associated with this entry'
    ],
    recommendation: [
      'No immediate action indicated by the simulation',
      'Verify using external threat intelligence when Live Mode is available'
    ]
  }
]

export function riskStyle(risk) {
  if (risk === 'CRITICAL') return 'text-red-400 bg-red-500/10 border-red-500/20'
  if (risk === 'HIGH') return 'text-orange-400 bg-orange-500/10 border-orange-500/20'
  if (risk === 'MEDIUM') return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
  if (risk === 'LOW') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
}
