// Project records, experience and credentials. Keep the website links in sync with index.html.
const portfolio = {
  "projects": [
    {
      "id": "honeypot",
      "title": "AI-Adaptive Honeypot",
      "section": "ML & data",
      "featured": true,
      "status": "Completed lab project",
      "role": "Individual developer with AI assistance",
      "technologies": [
        "Python",
        "scikit-learn",
        "FastAPI",
        "React",
        "SQLite"
      ],
      "summary": "I tested whether adding a behaviour model helped detect suspicious sessions. In controlled trials, detections rose from 1,200 to 1,400 out of 1,500. Both versions flagged 200 of 700 benign trials.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/HoneyPot"
        },
        {
          "label": "Baseline trials",
          "url": "https://github.com/Parthbadgujar1/HoneyPot/blob/main/report/data/scenario_evaluation.json"
        },
        {
          "label": "With behaviour model",
          "url": "https://github.com/Parthbadgujar1/HoneyPot/blob/main/report/data/scenario_evaluation_behaviour.json"
        },
        {
          "label": "Classifier results",
          "url": "https://github.com/Parthbadgujar1/HoneyPot/blob/main/report/data/model_evaluation.json"
        },
        {
          "label": "Simulation",
          "url": "https://github.com/Parthbadgujar1/HoneyPot/blob/main/report/data/adaptive_evaluation.json"
        },
        {
          "label": "Test suite",
          "url": "https://github.com/Parthbadgujar1/HoneyPot/tree/main/honeypot-backend/tests"
        },
        {
          "label": "Dashboard example",
          "url": "https://github.com/Parthbadgujar1/HoneyPot/blob/main/report/screens/dashboard_overview.png"
        }
      ],
      "caseStudy": {
        "question": "Does behavioural analysis improve detection without increasing false alarms in the same lab scenarios?",
        "work": "I built a defensive lab with SSH and web decoys, nine bait services, 13 rule classes, a dashboard, MITRE ATT&CK mapping and STIX 2.1 exports. I combined Random Forest and Isolation Forest behaviour analysis with the existing detection pipeline.",
        "result": "In 1,500 simulated attacks, detections rose from 1,200 to 1,400. In the scenario comparison, recall rose from 80.0% to 93.3%. The false-positive rate stayed at 28.6% in both runs. Separately, a UCB1 policy increased mean interactions by about 68% versus a static decoy in simulation.",
        "evaluation": "The held-out Random Forest F1 scores were 0.9998 for port scans versus benign traffic on CIC-IDS2017 and 0.9658 for reconnaissance versus normal traffic on UNSW-NB15. The repository contains 82 automated tests.",
        "limitation": "The two classifiers solve narrow tasks. The lab still flagged more than one in four benign trials. I would examine those cases before applying the detector to less controlled traffic."
      },
      "metrics": {
        "scope": "Controlled trials",
        "positiveTrials": 1500,
        "originalDetections": 1200,
        "detectionsWithBehaviourModel": 1400,
        "benignTrials": 700,
        "falseAlarmsPerRun": 200,
        "testsDefined": 82,
        "heldOutF1": {
          "CIC-IDS2017 port scan": 0.9998,
          "UNSW-NB15 reconnaissance": 0.9658
        },
        "simulationInteractionGainPercent": 68
      },
      "chart": {
        "dark": "charts/honeypot-dark.svg",
        "light": "charts/honeypot-light.svg",
        "alt": "In controlled trials, detection recall rose from 80.0% to 93.3%. Both versions flagged 28.6% of benign trials."
      }
    },
    {
      "id": "concrete",
      "title": "Fly-Ash Concrete Strength Prediction",
      "section": "ML & data",
      "featured": true,
      "status": "Delivered research project",
      "role": "Individual developer with AI assistance",
      "technologies": [
        "Python",
        "Pandas",
        "NumPy",
        "scikit-learn",
        "Jupyter",
        "Streamlit"
      ],
      "summary": "I compared six regression models on 112 verified mixes to predict 28-day compressive strength. On 22 held-out records, the final model had a reported mean absolute error of 3.49 MPa and R² of 0.856.",
      "links": [],
      "caseStudy": {
        "question": "How well can a model predict the 28-day strength of a mix it has never seen?",
        "work": "I verified 112 mixes, created features from their proportions and compared six regressors. I delivered the dataset and training notebook in 15 days, then packaged a command-line tool and a Streamlit demo.",
        "result": "On 22 unseen records, the final neural network achieved a mean absolute error of 3.49 MPa and an R² of 0.856. Across nested cross-validation folds, the root mean squared error was 5.19 MPa.",
        "evaluation": "Some records describe the same mix. I kept each formulation in a single group so the model could never see the same mix in training and testing. I used nested cross-validation to separate model selection from evaluation.",
        "limitation": "The holdout contained only 22 records. I would test the pipeline on an independently collected set of formulations before generalising beyond this sample."
      },
      "metrics": {
        "scope": "Project-reported results",
        "verifiedMixes": 112,
        "regressors": 6,
        "holdoutRows": 22,
        "holdoutR2": 0.856,
        "holdoutMaeMPa": 3.49,
        "nestedCvRmseMPa": 5.19
      }
    },
    {
      "id": "careersaathi",
      "title": "CareerSaathi",
      "section": "ML & data",
      "featured": true,
      "status": "Internship project and solo buildathon entry",
      "role": "Developer with AI assistance",
      "technologies": [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "FastAPI",
        "scikit-learn"
      ],
      "summary": "I built career-planning tools for students. In the SVC Tech edition, I compared a three-class student risk model with a simple rule on synthetic records. Test macro-F1 rose from 0.5864 to 0.7884.",
      "links": [
        {
          "label": "SVC Tech edition",
          "url": "https://github.com/Parthbadgujar1/CarrerSaathi"
        },
        {
          "label": "Model results",
          "url": "https://github.com/Parthbadgujar1/CarrerSaathi/blob/main/ml-service/models/metrics.json"
        },
        {
          "label": "Data generator",
          "url": "https://github.com/Parthbadgujar1/CarrerSaathi/blob/main/ml-service/generate_dataset.py"
        },
        {
          "label": "Confusion matrix",
          "url": "https://github.com/Parthbadgujar1/CarrerSaathi/blob/main/ml-service/figures/confusion_matrix.png"
        },
        {
          "label": "Product screens",
          "url": "https://github.com/Parthbadgujar1/CarrerSaathi/tree/main/docs/screenshots"
        }
      ],
      "caseStudy": {
        "question": "Can a simple model flag students who may need extra support?",
        "work": "At Skill Nex Gen, I worked on career planning tools, résumé workflows, learning paths, internship tracking and dashboards. For my solo SVC Tech AI Buildathon 2026 entry, I added a performance experiment, interview practice and an admissions assistant that retrieves approved passages and cites its sources.",
        "result": "The SVC Tech evaluation used 3,000 synthetic records. Logistic regression scored 0.7884 macro-F1 on the test set compared with 0.5864 for a rule baseline. The ridge model recorded MAE of 4.324 score points, against 11.386 for a mean predictor.",
        "evaluation": "I held out 600 of the 3,000 synthetic records. The classifier caught 28 of 44 cases labelled as needing attention, giving 63.6% recall for that class.",
        "limitation": "The data generator determines the patterns the models can learn. A real institution would need its own independent evaluation before using these scores."
      },
      "metrics": {
        "scope": "SVC Tech edition, synthetic student data",
        "rows": 3000,
        "testRows": 600,
        "baselineMacroF1": 0.5864,
        "testMacroF1": 0.7884,
        "baselineAccuracy": 0.5867,
        "testAccuracy": 0.8367,
        "needsAttentionRecall": 0.636,
        "ridgeTestMae": 4.324,
        "meanBaselineMae": 11.386
      },
      "chart": {
        "dark": "charts/careersaathi-dark.svg",
        "light": "charts/careersaathi-light.svg",
        "alt": "On synthetic student records, logistic regression scored 0.7884 macro-F1, compared with 0.5864 for the rule baseline."
      }
    },
    {
      "id": "caregesture",
      "title": "CareGesture",
      "section": "ML & data",
      "featured": false,
      "role": "Developer",
      "status": "Communication prototype",
      "technologies": [
        "MediaPipe",
        "scikit-learn",
        "Python",
        "JavaScript",
        "PWA"
      ],
      "summary": "I’m building a browser prototype that turns gestures into requests a caregiver can acknowledge. It uses 21 hand landmarks from MediaPipe and a classifier trained inside the app. It also recognises head movements and facial expressions.",
      "links": [],
      "progress": "Hands-free caregiver requests",
      "note": "This is an experimental communication aid. Requests need human confirmation, and the interface includes a manual option. It is unsuitable for emergency alerts or clinical decisions.",
      "invite": "Which movements cause false triggers? I’d like to compare intentional and incidental gestures with volunteers using fictional requests."
    },
    {
      "id": "labelsathi",
      "title": "LabelSathi",
      "section": "Applications",
      "featured": false,
      "role": "Developer",
      "status": "Prototype in development",
      "technologies": [
        "React",
        "FastAPI",
        "OpenCV",
        "OCR",
        "SQLAlchemy",
        "PostgreSQL"
      ],
      "summary": "I’m building a way to compare what an Indian food package promises on the front with its ingredient list and nutrition table. The app reads photos, decodes additive codes and extracts barcode and FSSAI details.",
      "links": [],
      "progress": "Reading packaged-food labels",
      "note": "A blurry photo can change a number or hide an ingredient. The prototype flags possible inconsistencies for a person to check against the package.",
      "invite": "I’m looking for examples of glare, curved packaging and small type to test when the reader should ask for a clearer image."
    },
    {
      "id": "finsight-weekly",
      "title": "FinSight Weekly",
      "section": "ML & data",
      "featured": false,
      "role": "Model development and evaluation",
      "status": "Forecasting experiment",
      "technologies": [
        "Python",
        "Streamlit",
        "Random Forest",
        "Time series",
        "MAE"
      ],
      "summary": "I tested whether a random forest could predict weekly spending more accurately than a simple four-week median.",
      "links": [],
      "progress": "Forecasting weekly expenses",
      "caseStudy": {
        "question": "Can a random forest beat a four-week median at predicting next week’s expenses?",
        "work": "I built a Streamlit app that takes four complete weeks of spending, oldest first. I compared a random forest against two simple forecasts using the previous week and the median of the previous four weeks.",
        "result": "The four-week median had the lowest mean absolute error. It beat the random forest by about ₹845 per week on this test set.",
        "evaluation": "I compared the absolute differences between predicted and actual spending over 26 held-out weeks. The chart shows the average error in rupees for each method.",
        "limitation": "The data comes from one household. I would test more households and longer time periods before drawing a wider conclusion."
      },
      "metrics": {
        "scope": "One historical household dataset",
        "holdoutWeeks": 26,
        "maeInr": {
          "Last week": 5524.674615384616,
          "Four-week median": 3507.155769230769,
          "Random forest": 4351.744712820513
        }
      },
      "comparison": {
        "label": "Mean absolute error · lower is better",
        "rows": [
          [
            "Four-week median",
            "₹3,507.16",
            63.482
          ],
          [
            "Random forest",
            "₹4,351.74",
            78.769
          ],
          [
            "Last week",
            "₹5,524.67",
            100.0
          ]
        ]
      }
    },
    {
      "id": "mindcare",
      "title": "MindCare Chat & Offline",
      "section": "Experiments",
      "featured": false,
      "status": "Offline research prototype · v7",
      "role": "Conversation design and evaluation",
      "technologies": [
        "Python",
        "JavaScript",
        "NLP",
        "Local inference",
        "Error analysis"
      ],
      "summary": "I’m testing how an offline conversation prototype handles new messages, including examples that challenged the earlier chat interface.",
      "links": [],
      "progress": "Testing intent recognition",
      "caseStudy": {
        "question": "How well does the offline assistant recognise what someone is asking for when the wording gets harder?",
        "work": "In a review of 14 fictional conversations with MindCare Chat v6, five unrelated opening messages received the same reply. In v7, I separated intent, topic and feeling into three local classifiers and paired them with a scripted guide.",
        "result": "The intent classifier got 28 of 35 test examples right. On a separate set of harder examples, it got 41 of 60 right.",
        "evaluation": "I compared macro-F1 on two sets of fictional examples. Macro-F1 gives each intent class equal weight. The lower score on the challenge set makes the remaining errors easier to see.",
        "limitation": "These are small, fictional datasets for testing a research prototype for adults. The scores measure text classification only. MindCare cannot provide treatment, diagnosis or emergency care."
      },
      "metrics": {
        "scope": "Fictional intent examples",
        "test": {
          "task": "intent",
          "train": "199",
          "split": "test",
          "n": "35",
          "correct": "28",
          "macro_f1": "0.7988"
        },
        "challenge": {
          "task": "intent",
          "train": "199",
          "split": "challenge",
          "n": "60",
          "correct": "41",
          "macro_f1": "0.649"
        }
      },
      "comparison": {
        "label": "Intent macro-F1 · higher is better",
        "rows": [
          [
            "Test set",
            "0.7988",
            79.88
          ],
          [
            "Challenge set",
            "0.6490",
            64.9
          ]
        ]
      }
    },
    {
      "id": "reportforge",
      "title": "ReportForge",
      "section": "Applications",
      "featured": false,
      "status": "Version 11 · In development",
      "role": "Student developer",
      "technologies": [
        "Python",
        "Flask",
        "MongoDB",
        "DOCX",
        "PDF"
      ],
      "summary": "I’m building an editor that lets students write reports without accidentally changing required college formatting. Administrators define editable fields in a Word template. Students can draft sections, review previous versions and export to Word or PDF.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/ReportForge"
        },
        {
          "label": "Project report",
          "url": "https://github.com/Parthbadgujar1/ReportForge/blob/main/docs/Final_Project_Report.md"
        }
      ],
      "progress": "Academic report templates",
      "note": "Version 11 includes optional AI writing assistance and a page preview. The current editor still needs automatic tables of contents and tools for editing headers and footers.",
      "invite": "I’d like to compare the exported document with blank college templates and find where page breaks or headings shift."
    },
    {
      "id": "sunsys",
      "title": "Sunsys Calling Desk",
      "section": "Applications",
      "featured": false,
      "role": "Developer",
      "status": "Prototype in development",
      "technologies": [
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Sarvam AI"
      ],
      "summary": "I’m building a dashboard for AI-assisted calls. It brings a live transcript, the answers to individual questions and a follow-up summary into one view.",
      "links": [],
      "progress": "Voice calls and follow-ups",
      "note": "The proposed conversation starts with an AI disclosure and checks whether it is a good time to speak. A person can ask for a callback instead."
    },
    {
      "id": "cryptoagile",
      "title": "CryptoAgile",
      "section": "Applications",
      "featured": false,
      "role": "Developer",
      "status": "Release candidate",
      "technologies": [
        "Python",
        "Policy management",
        "Migration planning"
      ],
      "summary": "I’m working on a toolkit for keeping track of cryptography in software projects. It explains policy decisions and helps teams organise upgrades into a migration plan.",
      "links": [],
      "progress": "Planning cryptography upgrades",
      "note": "The project is under development. It has no independent audit or FIPS validation."
    },
    {
      "id": "doraha",
      "title": "Doraha",
      "section": "Applications",
      "featured": false,
      "role": "AI and backend lead",
      "status": "Round 1 proposal · Team AEGIX",
      "technologies": [
        "Requirements analysis",
        "Data modelling",
        "API design",
        "AI prototyping"
      ],
      "summary": "Our two-person team proposed a tool for spotting where a vague client brief could lead to different products. It would present competing interpretations alongside the original wording, so the client could resolve the most costly ambiguity first.",
      "links": [],
      "progress": "Team AEGIX · Project proposal",
      "note": "My planned work covers the data model, API, prompts and checks that every quotation appears in the source brief. The proposal describes an evaluation on 20 sample requests."
    },
    {
      "id": "mulering",
      "title": "MuleRing Shield",
      "section": "ML & data",
      "featured": false,
      "status": "FinTech hackathon prototype",
      "role": "Team lead for the RBIH entry",
      "technologies": [
        "Python",
        "NumPy",
        "FastAPI",
        "Gradient boosting",
        "Graph features"
      ],
      "summary": "Our team explored payment fraud across institutions using synthetic accounts. A separate Elliptic benchmark showed that adding network features improved recall slightly but reduced precision.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/MuleRing"
        },
        {
          "label": "Elliptic results",
          "url": "https://github.com/Parthbadgujar1/MuleRing/blob/main/app/reports/elliptic.json"
        }
      ],
      "caseStudy": {
        "question": "Does sharing network information improve fraud detection when transaction patterns change?",
        "work": "I led the team entry. The demo links pseudonymous account activity across simulated institutions and explains alerts. A separate evaluation on the Elliptic Bitcoin dataset used time steps 1–29 for training, 30–34 for threshold selection and 35–49 for testing.",
        "result": "Across 16,670 labelled test transactions, adding shared network features moved recall from 72.39% to 75.44% while precision fell from 57.31% to 38.79%. PR-AUC stayed near 0.759.",
        "evaluation": "In the later test window, the transaction-only model missed all 169 labelled illicit cases. The earlier window had 85.78% recall.",
        "limitation": "The public benchmark tests the method on Bitcoin transactions. Its results do not establish performance on Indian bank payments."
      },
      "metrics": {
        "scope": "Elliptic Bitcoin benchmark, labelled test steps 35–49",
        "labelledTestRows": 16670,
        "transactionOnly": {
          "precision": 0.5731,
          "recall": 0.7239,
          "prAuc": 0.7588
        },
        "sharedNetworkFeatures": {
          "precision": 0.3879,
          "recall": 0.7544,
          "prAuc": 0.7587
        },
        "windows": [
          {
            "steps": "35–42",
            "detected": 784,
            "missed": 130
          },
          {
            "steps": "43–49",
            "detected": 0,
            "missed": 169
          }
        ]
      },
      "chart": {
        "dark": "charts/mulering-dark.svg",
        "light": "charts/mulering-light.svg",
        "alt": "On the Elliptic benchmark, adding shared network features raised recall from 72.39% to 75.44% and reduced precision from 57.31% to 38.79%."
      }
    },
    {
      "id": "revenuepulse",
      "title": "RevenuePulse",
      "section": "ML & data",
      "featured": false,
      "status": "Razorpay hackathon prototype",
      "role": "Team project",
      "technologies": [
        "Next.js",
        "PostgreSQL",
        "Prisma",
        "Logistic regression",
        "Isotonic calibration"
      ],
      "summary": "Our team explored how to prioritise follow-up after failed subscription payments. On 16,154 synthetic test rows, calibrated logistic regression recorded ROC-AUC of 0.7738 and a Brier score of 0.1826.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/RevenuePulse"
        },
        {
          "label": "Evaluation notes",
          "url": "https://github.com/Parthbadgujar1/RevenuePulse/blob/main/EVALUATION.md"
        },
        {
          "label": "Metrics",
          "url": "https://github.com/Parthbadgujar1/RevenuePulse/blob/main/services/ml/metrics.json"
        }
      ],
      "caseStudy": {
        "question": "Can an estimated chance of recovery help choose the next action for a failed subscription payment?",
        "work": "The project classifies the failure, estimates recovery probability and applies policy rules to suggest a retry, reminder or human review. The experiment compared logistic regression with gradient boosting on 80,769 synthetic rows.",
        "result": "Logistic regression recorded test ROC-AUC of 0.7738 versus 0.7711 for gradient boosting. Probability calibration lowered the Brier score from 0.1946 to 0.1826.",
        "evaluation": "64,615 training rows and 16,154 test rows. A lower Brier score means the predicted probabilities were closer to the observed outcomes on average.",
        "limitation": "The evaluation was simulated. Any financial amounts in the demo describe the simulation."
      },
      "metrics": {
        "scope": "Synthetic payment data",
        "rows": 80769,
        "trainingRows": 64615,
        "testRows": 16154,
        "rocAuc": 0.7738,
        "uncalibratedBrier": 0.1946,
        "calibratedBrier": 0.1826
      }
    },
    {
      "id": "medisync",
      "title": "MediSync AI",
      "section": "ML & data",
      "featured": false,
      "status": "PromptWars team submission",
      "role": "Team member and submission contact",
      "technologies": [
        "Python",
        "Streamlit",
        "scikit-learn",
        "Ridge regression",
        "Time-series features"
      ],
      "summary": "Our prototype forecasts medicine demand, estimates which batches may expire and proposes stock transfers for human review. The demo uses six simulated facilities and 15 medicines.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/medisync"
        },
        {
          "label": "Forecast code",
          "url": "https://github.com/Parthbadgujar1/medisync/blob/main/core/forecasting.py"
        },
        {
          "label": "Redistribution logic",
          "url": "https://github.com/Parthbadgujar1/medisync/blob/main/core/redistribution.py"
        },
        {
          "label": "Tests",
          "url": "https://github.com/Parthbadgujar1/medisync/tree/main/tests"
        }
      ],
      "caseStudy": {
        "question": "Could an expiring surplus at one facility cover a forecast shortage at another?",
        "work": "Our demo models 15 medicines across six simulated facilities. The prototype uses lagged demand, weekday and rolling-average features for a 30-day forecast. It simulates first-expiring-first-out usage, checks transfer limits and leaves approval to a person.",
        "result": "The demo connects a shortage estimate to a suggested transfer and an approval record.",
        "evaluation": "The repository includes synthetic inventory, usage history, facility locations and test cases for forecasting, expiry and redistribution.",
        "limitation": "All facilities and stock movements are simulated. The project has no measured effect on patient outcomes or hospital costs."
      },
      "metrics": {
        "scope": "Simulated inventory",
        "facilities": 6,
        "medicines": 15,
        "forecastDays": 30
      }
    },
    {
      "id": "jalchakra",
      "title": "JalChakra",
      "section": "ML & data",
      "featured": false,
      "status": "Water management prototype",
      "role": "Prototype developer",
      "technologies": [
        "Water-level monitoring",
        "Usage forecasting",
        "Scenario analysis"
      ],
      "summary": "I built a prototype that uses water levels, consumption, rainfall and alternative supply estimates to explore how long stored water may last. It compares supply intervals ranging from two to eight days.",
      "links": []
    },
    {
      "id": "terashield",
      "title": "TeraShield",
      "section": "ML & data",
      "featured": false,
      "status": "SIH 2026 prototype in testing",
      "role": "Team entry with individual prototype development",
      "technologies": [
        "GIS",
        "Python",
        "FastAPI",
        "PostGIS"
      ],
      "summary": "For SIH 26191, I worked on a prototype that maps hazard exposure and compares possible relocation sites. The demo explores how available space, water and access affect site capacity.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/TeraShield"
        },
        {
          "label": "Demo code",
          "url": "https://github.com/Parthbadgujar1/TeraShieldDemo"
        }
      ]
    },
    {
      "id": "campus-connect",
      "title": "Campus Connect",
      "section": "Applications",
      "featured": false,
      "status": "VishX team prototype in testing",
      "role": "Primary developer on a team",
      "technologies": [
        "Next.js",
        "React",
        "Fastify",
        "MongoDB",
        "WebSockets"
      ],
      "summary": "I worked on database schemas, backend integration, navigation and testing for a campus community platform. I also worked on Chat, Loops and Discover, and helped test hosting with MongoDB Atlas.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/Campus_Connect"
        },
        {
          "label": "Chat module",
          "url": "https://github.com/Parthbadgujar1/Campus_Connect/tree/main/apps/api/src/modules/chats"
        }
      ],
      "caseStudy": {
        "question": "How can students, faculty, industry experts, moderators and administrators share a platform while seeing the right controls?",
        "work": "As the primary developer in a team, I worked on the backend, data model and interface for a community with a feed, real-time chat, spaces and events.",
        "result": "The team built a prototype with five user roles. My work included database changes, module testing, interface refinements and fixes during hosting setup.",
        "evaluation": "I tested the Chat, Loops and Discover modules and helped troubleshoot hosting with MongoDB Atlas. The project documentation describes which controls each of the five roles can access.",
        "limitation": "The prototype was still in testing. I don’t have data on reliability under sustained traffic or on how often students return."
      },
      "metrics": {
        "scope": "Team prototype",
        "userRoles": 5
      }
    },
    {
      "id": "solvesphere",
      "title": "SolveSphere",
      "section": "Applications",
      "featured": false,
      "status": "SIH 2026 team prototype",
      "role": "Team contributor",
      "technologies": [
        "React",
        "TypeScript",
        "FastAPI",
        "PostgreSQL",
        "pgvector"
      ],
      "summary": "Our SIH 26043 prototype turns citizen reports into trackable projects. It explores duplicate detection, review and matching a verified problem to a university or industry partner.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/SolveSphere"
        },
        {
          "label": "Matching service",
          "url": "https://github.com/Parthbadgujar1/SolveSphere/blob/main/backend/app/services/matching_service.py"
        }
      ]
    },
    {
      "id": "neural-nexus",
      "title": "Neural Nexus",
      "section": "Applications",
      "featured": false,
      "status": "SIH 2025 team prototype",
      "role": "Interface and chat contributor",
      "technologies": [
        "Next.js",
        "Firebase",
        "TypeScript"
      ],
      "summary": "I contributed to the interface and real-time chat experience for a student support prototype. The project brings a check-in, conversation and support resources into one place.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/Neural-Nexus"
        },
        {
          "label": "Chat screen",
          "url": "https://github.com/Parthbadgujar1/Neural-Nexus/blob/main/src/app/chatbot/page.tsx"
        }
      ]
    },
    {
      "id": "swasthyasetu",
      "title": "SwasthyaSetu AI",
      "section": "Applications",
      "featured": false,
      "status": "Seva Innovation project",
      "role": "Project entry",
      "technologies": [
        "Multilingual interface",
        "Information retrieval"
      ],
      "summary": "This project helps people explore government healthcare schemes, review document requirements and follow application steps in Marathi, Hindi or English.",
      "links": [
        {
          "label": "Project demo",
          "url": "https://swasthyasetuai.onrender.com/"
        }
      ]
    },
    {
      "id": "pysystem",
      "title": "PySystem",
      "section": "Experiments",
      "featured": false,
      "status": "Practice project",
      "role": "Python project",
      "technologies": [
        "Python",
        "CLI",
        "Web dashboard",
        "Automated tests"
      ],
      "summary": "PySystem collects CPU, memory, disk and network readings for terminal and web dashboards. It can find large or duplicate files and export snapshots for comparison.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/PySystem"
        },
        {
          "label": "Test files",
          "url": "https://github.com/Parthbadgujar1/PySystem/tree/main/tests"
        }
      ]
    },
    {
      "id": "ml-lab",
      "title": "Neural Networks and Language Models",
      "section": "Experiments",
      "featured": false,
      "status": "Learning repository",
      "role": "Learning project",
      "technologies": [
        "Python",
        "NumPy",
        "PyTorch"
      ],
      "summary": "I’m studying how neural networks learn through small experiments with automatic differentiation, XOR, softmax, MNIST, attention and a character-level transformer.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/PROJECT-AGI"
        },
        {
          "label": "Autodiff",
          "url": "https://github.com/Parthbadgujar1/PROJECT-AGI/blob/main/foundations/micrograd.py"
        },
        {
          "label": "Attention example",
          "url": "https://github.com/Parthbadgujar1/PROJECT-AGI/blob/main/llm-research/attention_demo.py"
        },
        {
          "label": "Transformer code",
          "url": "https://github.com/Parthbadgujar1/PROJECT-AGI/blob/main/llm-research/gpt.py"
        }
      ]
    },
    {
      "id": "chess",
      "title": "AI Chess Mentor",
      "section": "Experiments",
      "featured": false,
      "status": "Repository prototype",
      "role": "Practice project",
      "technologies": [
        "Next.js",
        "TypeScript"
      ],
      "summary": "This chess prototype pairs an interactive board with AI-assisted move suggestions and feedback on illegal moves.",
      "links": [
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/AI-mentor-Chess"
        },
        {
          "label": "Board component",
          "url": "https://github.com/Parthbadgujar1/AI-mentor-Chess/blob/main/src/components/chess/Chessboard.tsx"
        }
      ]
    },
    {
      "id": "solar",
      "title": "Dual-Axis Solar Tracker",
      "section": "Hardware",
      "featured": false,
      "status": "Working academic prototype",
      "role": "Team lead and developer",
      "technologies": [
        "Arduino Nano",
        "LDR sensors",
        "Two servo motors",
        "Embedded C"
      ],
      "summary": "I led a team that built a two-axis solar tracker. The controller compares light sensor readings and moves the panel toward the brightest source using two servo motors.",
      "links": [
        {
          "label": "Case study",
          "url": "solar.html"
        }
      ],
      "image": "images/solarpanel.jpeg"
    },
    {
      "id": "vishx",
      "title": "VishX Technologies",
      "section": "Client work",
      "featured": false,
      "status": "VishX internship",
      "role": "Web development intern",
      "technologies": [
        "HTML",
        "CSS",
        "JavaScript"
      ],
      "summary": "During my web development internship at VishX, I contributed to the company site. It introduces the team’s services and shows examples of client work.",
      "links": [
        {
          "label": "Visit website",
          "url": "https://vishxtechnologies.online/"
        },
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/VishX"
        }
      ],
      "art": "images/web-vishx.svg"
    },
    {
      "id": "uora",
      "title": "UORA Publications",
      "section": "Client work",
      "featured": false,
      "status": "VishX internship",
      "role": "AI-assisted web development and testing",
      "technologies": [
        "Publishing workflows",
        "Database updates",
        "PDF access"
      ],
      "summary": "I worked on journal, issue and article records, updated DOI and page metadata, checked access to PDFs and fixed the navigation to the journals page.",
      "links": [
        {
          "label": "Visit website",
          "url": "https://uorapublications.com"
        }
      ],
      "image": "images/uora.jpg",
      "art": "images/web-uora.svg"
    },
    {
      "id": "satya",
      "title": "Satya Cabs & Holidays",
      "section": "Client work",
      "featured": false,
      "status": "VishX internship",
      "role": "AI-assisted development, testing and listing setup",
      "technologies": [
        "Website content",
        "Redirections",
        "SEO",
        "Business listings"
      ],
      "summary": "At VishX, I updated travel pages and redirects, worked on the cab booking admin flow and set up business profiles on seven platforms. I handed over a list of profiles that still needed verification.",
      "links": [
        {
          "label": "Visit website",
          "url": "https://satyacabsholidays.com"
        }
      ],
      "image": "images/satyacabs.jpg",
      "art": "images/web-satya.svg"
    },
    {
      "id": "nirvona",
      "title": "Nirvona Education Tech · NirvoEdu",
      "section": "Client work",
      "featured": false,
      "status": "VishX internship",
      "role": "AI-assisted web development and testing",
      "technologies": [
        "PHP",
        "MySQL",
        "REST APIs",
        "PhonePe",
        "Namecheap cPanel"
      ],
      "summary": "I worked on student records, exam results, package changes and admin workflows. I debugged database operations, tested sign-in and API behaviour, helped integrate PhonePe and tested the payment flow.",
      "links": [
        {
          "label": "Visit website",
          "url": "https://nirvonaedu.com/"
        }
      ],
      "image": "images/nirvoedu.jpg",
      "art": "images/web-nirvona.svg"
    },
    {
      "id": "orlune",
      "title": "ORLUNE · TheJwell",
      "section": "Web design",
      "featured": false,
      "status": "Jewellery storefront concept",
      "role": "Frontend study",
      "technologies": [
        "React",
        "TypeScript",
        "Vite"
      ],
      "summary": "I built a jewellery showcase in React and TypeScript. Visitors can browse animated product cards and open each piece in a larger, focused view.",
      "links": [
        {
          "label": "Visit website",
          "url": "https://jwell-six.vercel.app/"
        },
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/thejwell"
        }
      ],
      "art": "images/web-orlune.svg"
    },
    {
      "id": "portfolio",
      "title": "Personal portfolio",
      "section": "Web design",
      "featured": false,
      "status": "Personal project",
      "role": "Design and development",
      "technologies": [
        "HTML",
        "CSS",
        "JavaScript",
        "GitHub Pages"
      ],
      "summary": "I built this portfolio with HTML, CSS, JavaScript and AI assistance. Choose a path for recruiters, students or collaborators. Nova searches the project records offline. The particle sculpture uses WebGL with a Canvas fallback.",
      "links": [
        {
          "label": "Visit website",
          "url": "https://parthbadgujar1.github.io/Portfolio/"
        },
        {
          "label": "Portfolio repository",
          "url": "https://github.com/Parthbadgujar1/Portfolio"
        }
      ],
      "art": "images/web-portfolio.svg"
    },
    {
      "id": "adv",
      "title": "Adv. Ramesh Dhakane",
      "section": "Web design",
      "featured": false,
      "status": "Advocate website demo",
      "role": "Frontend study",
      "technologies": [
        "React",
        "Vite"
      ],
      "summary": "I designed a single-page site with practice areas, a searchable collection of example records, common questions and an enquiry form. The records are illustrative.",
      "links": [
        {
          "label": "Visit website",
          "url": "https://advrameshndhakane.vercel.app/"
        }
      ],
      "art": "images/web-adv.svg"
    },
    {
      "id": "brainsmart",
      "title": "BrainSmart School",
      "section": "Web design",
      "featured": false,
      "status": "School website demo",
      "role": "Frontend study",
      "technologies": [
        "React",
        "Vite",
        "React Router"
      ],
      "summary": "I designed a school website where families can browse news, check the event calendar and browse the staff directory. The demo uses sample school information.",
      "links": [
        {
          "label": "Visit website",
          "url": "https://brainsmartschool.vercel.app/"
        },
        {
          "label": "Repository",
          "url": "https://github.com/Parthbadgujar1/BrainSmart"
        }
      ],
      "art": "images/web-brainsmart.svg"
    }
  ],
  "experience": [
    {
      "organization": "DevNest",
      "role": "AI/ML Intern · Remote",
      "period": "16 Dec 2026 – 13 Jan 2027",
      "current": true,
      "summary": "",
      "projects": []
    },
    {
      "organization": "Skill Nex Gen",
      "role": "Software Development Intern",
      "period": "Aug 2026 – Present",
      "summary": "I work on CareerSaathi, a student career platform built with React, Node.js and MongoDB. My contributions include résumé tools, learning paths, internship tracking, certificates, sign-in and student dashboards.",
      "projects": [
        "careersaathi"
      ]
    },
    {
      "organization": "VishX Technologies",
      "role": "Full Stack Development Intern · Web Developer",
      "period": "1 Aug – 1 Nov 2026",
      "summary": "I contributed to the company website, three client sites and a campus community prototype. I updated database records, tested APIs and payment flows, fixed navigation and helped deploy responsive pages.",
      "projects": [
        "vishx",
        "uora",
        "satya",
        "nirvona",
        "campus-connect"
      ]
    },
    {
      "organization": "Corizo",
      "role": "Marketing Intern",
      "period": "9 Mar – 9 Apr 2026",
      "summary": "",
      "projects": []
    },
    {
      "organization": "Concrete strength research",
      "role": "Machine Learning Developer",
      "period": "15-day engagement",
      "summary": "Prepared a concrete-mix dataset and delivered a model-training notebook for a research project. I compared six regressors and used grouped validation to keep repeated mixes together.",
      "projects": [
        "concrete"
      ]
    }
  ],
  "skills": [
    {
      "category": "Data preparation and analysis",
      "items": [
        "Python",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Jupyter",
        "Exploratory data analysis",
        "Data cleaning",
        "Feature engineering"
      ],
      "relatedProject": "concrete"
    },
    {
      "category": "Machine learning",
      "items": [
        "scikit-learn",
        "Regression",
        "Classification",
        "Random Forest",
        "Isolation Forest",
        "Gradient boosting",
        "SVR",
        "MLP",
        "Cross-validation",
        "Error analysis"
      ],
      "relatedProject": "honeypot"
    },
    {
      "category": "Evaluation",
      "items": [
        "Grouped splits",
        "Nested cross-validation",
        "Precision and recall",
        "F1",
        "MAE",
        "RMSE",
        "R²",
        "Baseline comparisons"
      ],
      "relatedProject": "careersaathi"
    },
    {
      "category": "Computer vision and OCR",
      "items": [
        "MediaPipe",
        "OpenCV",
        "Optical character recognition",
        "Hand landmarks"
      ],
      "relatedProject": "caregesture"
    },
    {
      "category": "Web development",
      "items": [
        "JavaScript",
        "HTML",
        "CSS",
        "Bootstrap",
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "Fastify",
        "REST APIs"
      ],
      "relatedProject": "campus-connect"
    },
    {
      "category": "Python applications",
      "items": [
        "FastAPI",
        "Flask",
        "Streamlit"
      ],
      "relatedProject": "medisync"
    },
    {
      "category": "Databases and backend",
      "items": [
        "PHP",
        "MySQL",
        "MongoDB",
        "SQL fundamentals",
        "Authentication",
        "Role-based access"
      ],
      "relatedProject": "nirvona"
    },
    {
      "category": "Development and testing",
      "items": [
        "Git",
        "GitHub",
        "Postman",
        "Linux and WSL",
        "API testing",
        "Debugging",
        "cPanel deployment"
      ],
      "relatedProject": "nirvona"
    },
    {
      "category": "Defensive security",
      "items": [
        "Honeypots",
        "Intrusion detection",
        "MITRE ATT&CK",
        "STIX 2.1"
      ],
      "relatedProject": "honeypot"
    },
    {
      "category": "Hardware",
      "items": [
        "Arduino Nano",
        "LDRs",
        "Servo motors",
        "Embedded C"
      ],
      "relatedProject": "solar"
    },
    {
      "category": "Learning and practice",
      "items": [
        "PyTorch",
        "Automatic differentiation",
        "Attention",
        "Java OOP",
        "PostgreSQL",
        "Docker"
      ],
      "relatedProject": "ml-lab"
    },
    {
      "category": "AI-assisted development",
      "items": [
        "Claude Code",
        "Codex",
        "Cursor",
        "Google Antigravity",
        "OpenCode",
        "Prompting",
        "Output review"
      ],
      "relatedProject": "careersaathi"
    }
  ],
  "leadership": [
    "Led a five-member Smart India Hackathon team, divided work and coordinated the presentation.",
    "Helped organise two college events.",
    "Student member of the Indian Society for Technical Education (ISTE), February 2025 to February 2029."
  ],
  "events": [
    {
      "name": "Aether 2027",
      "work": "HackIndia · National hackathon",
      "type": "Team application · First evaluation pending"
    },
    {
      "name": "SVC Tech AI Buildathon 2026",
      "work": "CareerSaathi · Education and career intelligence",
      "type": "Solo entry · Participation certificate",
      "relatedProject": "careersaathi"
    },
    {
      "name": "2nd NextGen Hackathon 2026",
      "work": "Team AEGIX presented LifeOS, a digital twin concept for household finances and daily planning.",
      "type": "ACM Fremont Chapter and SCRS · 15–16 Aug 2026"
    },
    {
      "name": "ViCoDathon 2026",
      "work": "AB Talks · Autonomous AI Creator",
      "type": "Solo participation",
      "date": "2026-08-14"
    },
    {
      "name": "Smart India Hackathon 2025",
      "work": "Neural Nexus · SIH25092",
      "type": "Team project"
    },
    {
      "name": "Smart India Hackathon 2026",
      "work": "TeraShield · SIH26191 and SolveSphere · SIH26043",
      "type": "Project entries"
    },
    {
      "name": "RBIH FinTech Innovation Hackathon 2026",
      "work": "MuleRing Shield",
      "type": "Team lead · concept note",
      "relatedProject": "mulering"
    },
    {
      "name": "Razorpay Hackathon",
      "work": "RevenuePulse",
      "type": "Team project",
      "relatedProject": "revenuepulse"
    },
    {
      "name": "MSME Idea Hackathon",
      "work": "LifeOS · household finance, reminders and important documents",
      "type": "Concept"
    },
    {
      "name": "Seva Innovation",
      "work": "CareerSaathi and SwasthyaSetu AI",
      "type": "Participation"
    },
    {
      "name": "PromptWars × Technical Community University",
      "work": "MediSync AI",
      "type": "Team submission",
      "date": "2026-12-06",
      "relatedProject": "medisync"
    },
    {
      "name": "Project Expo IGNITE 2025",
      "work": "CSMSS Chh. Shahu College of Engineering",
      "type": "Engineering project exhibition · Participant",
      "date": "2025-06-14"
    }
  ],
  "credentials": [
    {
      "title": "Full Stack Development Internship",
      "issuer": "VishX Technologies",
      "type": "Completion certificate",
      "date": "2026-11-09"
    },
    {
      "title": "Marketing Internship",
      "issuer": "Corizo",
      "type": "Internship certificate",
      "date": "2026-04-09"
    },
    {
      "title": "Git – Skill Up",
      "issuer": "GeeksforGeeks",
      "type": "Course completion"
    },
    {
      "title": "Python",
      "issuer": "GeeksforGeeks",
      "type": "Course certificate"
    },
    {
      "title": "Agentic AI Workshop",
      "issuer": "Progression School",
      "type": "Workshop participation",
      "date": "2025-10-14"
    },
    {
      "title": "Build an E-Commerce Platform Using React",
      "issuer": "Scaler",
      "type": "Masterclass participation",
      "date": "2026-02-07"
    },
    {
      "title": "AI Tools and ChatGPT",
      "issuer": "be10x",
      "type": "Workshop completion",
      "date": "2026-04-19"
    },
    {
      "title": "Résumé Writing Tips",
      "issuer": "Skill India Digital Hub",
      "type": "Online course participation"
    },
    {
      "title": "Data Science & ML",
      "issuer": "Zaalima Development",
      "type": "Internship assessment",
      "result": "50/50",
      "date": "2026-12-20"
    },
    {
      "title": "Internship Common Aptitude Test",
      "issuer": "ICAT",
      "type": "Qualified",
      "result": "Score 66 · All India rank 910",
      "date": "2025-12-22"
    },
    {
      "title": "National Unity Day Quiz",
      "issuer": "CSMSS · IIC Cell",
      "type": "Certificate of appreciation",
      "result": "A+ rank",
      "date": "2025-10-31"
    }
  ],
  "offers": [
    [
      "Zaalima Development",
      "Data Science & Machine Learning",
      "Dec 2026"
    ],
    [
      "LogicVeda Technologies",
      "Data Science & Analytics",
      "Dec 2026"
    ],
    [
      "Bluestock Fintech",
      "Data Analyst",
      "Dec 2026"
    ],
    [
      "ApexElement Solutions",
      "Artificial Intelligence",
      "Dec 2026"
    ],
    [
      "InAmigos Foundation",
      "AI Web Development · via Internshala",
      "Jun 2026"
    ],
    [
      "Beeskilled",
      "Machine Learning & AI",
      "Jun 2026"
    ]
  ]
};
