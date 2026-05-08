import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import './SchemeResults.css';
const SchemeResults = () => {

  const { language } = useLanguage();

  const [schemes] = useState([
    {
      id: 1,

      name: {
        en: "Atal Pension Yojana",
        te: "అటల్ పెన్షన్ యోజన"
      },

      category: {
        en: "Pension",
        te: "పెన్షన్"
      },

      ministry: {
        en: "Ministry of Finance",
        te: "ఆర్థిక మంత్రిత్వ శాఖ"
      },

      benefits: {
        en: "Guaranteed pension of ₹1,000 - ₹5,000 per month",
        te: "ప్రతి నెల ₹1,000 - ₹5,000 వరకు హామీ పెన్షన్"
      },

      description: {
        en: "Pension scheme for workers in unorganized sector.",
        te: "అసంఘటిత రంగ కార్మికుల కోసం పెన్షన్ పథకం."
      },

      documents: {
        en: [
          "Bank account",
          "Aadhar card",
          "Mobile number"
        ],
        te: [
          "బ్యాంక్ ఖాతా",
          "ఆధార్ కార్డు",
          "మొబైల్ నంబర్"
        ]
      },

      deadline: {
        en: "Ongoing",
        te: "కొనసాగుతోంది"
      },

      matchPercentage: 86,
      icon: "👴"
    },

    {
      id: 2,

      name: {
        en: "Pradhan Mantri Awas Yojana (PMAY)",
        te: "ప్రధాన్ మంత్రి ఆవాస్ యోజన"
      },

      category: {
        en: "Housing",
        te: "గృహ నిర్మాణం"
      },

      ministry: {
        en: "Ministry of Housing",
        te: "గృహ నిర్మాణ శాఖ"
      },

      benefits: {
        en: "Interest subsidy up to ₹2.67 lakh on home loans",
        te: "ఇంటి రుణాలపై ₹2.67 లక్షల వరకు వడ్డీ సబ్సిడీ"
      },

      description: {
        en: "Housing for All by 2022 - Financial assistance for affordable housing.",
        te: "అందరికీ ఇల్లు - సరసమైన గృహాల కోసం ఆర్థిక సహాయం."
      },

      documents: {
        en: [
          "Aadhar card",
          "Income certificate",
          "Bank statement"
        ],
        te: [
          "ఆధార్ కార్డు",
          "ఆదాయ ధృవీకరణ పత్రం",
          "బ్యాంక్ స్టేట్‌మెంట్"
        ]
      },

      deadline: {
        en: "Ongoing",
        te: "కొనసాగుతోంది"
      },

      matchPercentage: 80,
      icon: "🏠"
    },

    {
      id: 3,

      name: {
        en: "Ayushman Bharat - PMJAY",
        te: "ఆయుష్మాన్ భారత్ - పీఎంజేఏవై"
      },

      category: {
        en: "Healthcare",
        te: "ఆరోగ్యం"
      },

      ministry: {
        en: "Ministry of Health",
        te: "ఆరోగ్య శాఖ"
      },

      benefits: {
        en: "Health coverage up to ₹5 lakh per family per year",
        te: "ప్రతి కుటుంబానికి సంవత్సరానికి ₹5 లక్షల ఆరోగ్య బీమా"
      },

      description: {
        en: "World's largest government-funded healthcare program for poor families.",
        te: "పేద కుటుంబాల కోసం ప్రపంచంలోనే అతిపెద్ద ప్రభుత్వ ఆరోగ్య పథకం."
      },

      documents: {
        en: [
          "Aadhar card",
          "Ration card",
          "Income certificate"
        ],
        te: [
          "ఆధార్ కార్డు",
          "రేషన్ కార్డు",
          "ఆదాయ ధృవీకరణ పత్రం"
        ]
      },

      deadline: {
        en: "Ongoing",
        te: "కొనసాగుతోంది"
      },

      matchPercentage: 78,
      icon: "🏥"
    }
  ]);

  return (
    <div className="results-container">

      <div className="results-header">
        <h2>
          {language === 'te'
            ? 'మీకు అర్హత ఉన్న ప్రభుత్వ పథకాలు'
            : 'Your Eligible Government Schemes'}
        </h2>

        <p>
          {language === 'te'
            ? `మీ ప్రొఫైల్ ఆధారంగా ${schemes.length} పథకాలు కనుగొన్నాము`
            : `Based on your profile, we found ${schemes.length} schemes`}
        </p>
      </div>

      <div className="schemes-grid">

        {schemes.map((scheme) => (

          <div key={scheme.id} className="scheme-card">

            <div className="scheme-icon">
              {scheme.icon}
            </div>

            <div className="scheme-content">

              <div className="scheme-header">

                <h3>
                  {scheme.name[language]}
                </h3>

                <div className="match-badge">
                  {scheme.matchPercentage}%
                  {' '}
                  {language === 'te' ? 'సరిపోలిక' : 'Match'}
                </div>

              </div>

              <p className="scheme-description">
                {scheme.description[language]}
              </p>

              <div className="scheme-details">

                <span className="detail-tag">
                  🏷️ {scheme.category[language]}
                </span>

                <span className="detail-tag">
                  🎁 {scheme.benefits[language]}
                </span>

              </div>

              <div className="scheme-footer">

                <button className="view-details-btn">
                  {language === 'te'
                    ? 'వివరాలు చూడండి →'
                    : 'View Details →'}
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>
    </div>
  );
};

export default SchemeResults;