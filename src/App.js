import { useState } from "react";

var BLUE   = "#003087";
var LBLUE  = "#0067B1";
var RED    = "#E4002B";
var GREEN  = "#00875A";
var AMBER  = "#FF8B00";
var PURPLE = "#6554C0";
var TEAL   = "#00A896";
var ORANGE = "#FF6B35";
var WHITE  = "#FFFFFF";
var G100   = "#F0F2F5";
var G200   = "#E2E6EC";
var G400   = "#9AAABF";
var G600   = "#5A6A82";
var G800   = "#2C3A4F";

// ── Sample emails ─────────────────────────────────────────────────────────────
var SAMPLE_EMAILS = [
  {
    id: "EMAIL-001",
    from: "agent.martinez@suncoastinsurance.com",
    subject: "NEW SUBMISSION - Personal Auto - Rivera Family - Effective 01 Apr 2025",
    received: "Mon, 17 Mar 2025 09:14:22",
    type: "New Business",
    product: "Personal Auto",
    badge: "NB",
    badgeColor: GREEN,
    preview: "Please find below a new Personal Auto submission for the Rivera family. All MVRs are clean...",
    body: "From: agent.martinez@suncoastinsurance.com\nTo: newbusiness@gwpolicycenter.internal\nDate: Mon, 17 Mar 2025 09:14:22 -0500\nSubject: NEW SUBMISSION - Personal Auto - Rivera Family - Effective 01 Apr 2025\n\nDear PolicyCenter New Business Team,\n\nNEW BUSINESS SUBMISSION -- PERSONAL AUTO\nSubmission Reference: SUB-2025-NB-PA-0391\n\nNAMED INSURED\n  Full Name: Elena Rivera\n  Date of Birth: 14 Sep 1982\n  Gender: Female\n  Marital Status: Married\n  Occupation: Registered Nurse\n  Email: e.rivera@email.com\n  Mobile: (786) 304-9921\n\nMAILING ADDRESS\n  Street: 4421 SW 87th Avenue\n  City / State: Miami, FL 33165\n  County: Miami-Dade\n\nPOLICY DETAILS\n  Product: Personal Auto (PALine)\n  Effective Date: 01 Apr 2025\n  Expiration Date: 01 Apr 2026\n  Payment Plan: Monthly EFT\n  Prior Carrier: State Farm\n  Continuous Insurance: Yes -- 7 years\n\nDRIVERS\n  Driver 1: Elena Rivera DOB 14 Sep 1982, FL License R220-491-82-140-0, MVR Clean\n  Driver 2: Miguel Rivera DOB 08 Jan 1980, FL License R220-810-80-089-0, MVR Clean\n\nVEHICLES\n  Vehicle 1: 2021 Toyota Camry LE VIN 4T1B11HK6MU012345, Commute 14,500mi, Financed\n  Vehicle 2: 2019 Honda CR-V EX VIN 2HKRW2H50KH512345, Pleasure 8,200mi, Owned\n\nREQUESTED COVERAGES (Vehicle 1)\n  Bodily Injury: $250,000/$500,000\n  Property Damage: $100,000\n  Uninsured Motorist BI: $250,000/$500,000 Stacked\n  PIP: $10,000 (FL mandatory)\n  Medical Payments: $5,000\n  Comprehensive: ACV/$500 deductible\n  Collision: ACV/$500 deductible\n  Rental Reimbursement: $40/day/$1,200 max\n\nPRODUCER\n  Agency: Suncoast Insurance Agency | Code: SC-FL-0482\n  Agent: Carlos Martinez | License: FL-P082341\n  Commission: 12%",
  },
  {
    id: "EMAIL-002",
    from: "submissions@premiumbrokerage.com",
    subject: "HO-3 Submission - Chen Residence - 4820 Brickell Ave Miami - Effective 15 Apr 2025",
    received: "Tue, 18 Mar 2025 14:32:07",
    type: "New Business",
    product: "HO-3 Homeowners",
    badge: "NB",
    badgeColor: GREEN,
    preview: "Submitting HO-3 for high-value property in Brickell. Replacement cost $1,850,000. Client has closing 10 Apr...",
    body: "From: submissions@premiumbrokerage.com\nTo: newbusiness@gwpolicycenter.internal\nDate: Tue, 18 Mar 2025 14:32:07 -0500\nSubject: HO-3 Submission - Chen Residence - PRIORITY CLOSING 10 APR\n\nNEW BUSINESS SUBMISSION -- HO-3 HOMEOWNERS\nSubmission Reference: SUB-2025-NB-HO-0047\nPRIORITY: CLOSING DATE 10 APR 2025\n\nNAMED INSURED\n  Full Name: James Wei-Chen\n  Co-Insured: Lily Chen\n  DOB: James 03 Nov 1975 / Lily 19 Feb 1978\n  Occupation: James: Investment Banker / Lily: Physician\n  Phone: (305) 218-4490\n\nPROPERTY ADDRESS\n  4820 Brickell Avenue, Unit 48A, Miami FL 33131\n  Type: High-Rise Condominium (48th floor)\n  Year Built: 2018\n  Construction: Reinforced Concrete/Steel Frame\n  Square Footage: 4,200 sq ft\n\nCOVERAGES REQUESTED\n  Coverage A -- Dwelling: $1,850,000 (RCV)\n  Inflation Guard: 8%\n  Ordinance or Law: 25%\n  Coverage C -- Personal Property: $420,000 (RCV)\n  Coverage D -- Loss of Use: $370,000\n  Coverage E -- Liability: $500,000\n  Coverage F -- Medical Payments: $10,000\n  Hurricane Deductible: 5% (requesting buyback to 2%)\n  All-Peril Deductible: $2,500\n\nSCHEDULED ITEMS\n  Fine Art: $180,000 (Sotheby's appraisal attached)\n  Jewellery: $95,000 (GIA appraisal attached)\n  Wine Collection: $28,000\n\nMORTGAGEE\n  JPMorgan Private Bank, Loan JPM-2025-MIA-04490\n\nPRIOR INSURANCE\n  Citizens Property Insurance CIT-2024-1188-MB, Zero claims 8 years\n\nPRODUCER\n  Agency: Premium Brokerage Services | Code: PBS-FL-0091\n  Agent: Alicia Pham | License: FL-P177823\n  Commission: 14%",
  },
  {
    id: "EMAIL-003",
    from: "ops@metroplumbingllc.com",
    subject: "MID-TERM ENDORSEMENT - Add Vehicle + Driver - Policy CA-2024-11203 - URGENT",
    received: "Wed, 19 Mar 2025 08:55:41",
    type: "Endorsement",
    product: "Commercial Auto",
    badge: "END",
    badgeColor: AMBER,
    preview: "Need to add new vehicle and driver to commercial auto policy effective 21 Mar 2025. Contract starts Monday...",
    body: "From: ops@metroplumbingllc.com\nTo: endorsements@gwpolicycenter.internal\nDate: Wed, 19 Mar 2025 08:55:41 -0500\nSubject: MID-TERM ENDORSEMENT REQUEST - URGENT\n\nEXISTING POLICY: CA-2024-11203\nNamed Insured: Metro Plumbing & HVAC LLC\nRequested Effective: 21 Mar 2025 (URGENT)\n\nENDORSEMENT 1 -- ADD VEHICLE\n  2024 Ram ProMaster City Cargo Van\n  VIN: ZFBHRFAB4R7A00123\n  GVWR: 5,712 lbs (Class 2B)\n  Use: Commercial Service\n  Annual Miles: 28,000\n  Garaging Zip: 33147\n  Ownership: Leased (Ram Commercial Fleet Leasing)\n  Additional Insured: Ram Commercial Fleet Leasing required\n  Loan/Lease Payoff: Add\n  Coverage: $1M CSL, ACV/$1,000 Comp, ACV/$2,500 Collision, $1M UM/UIM\n\nENDORSEMENT 2 -- ADD DRIVER\n  Name: Darius Williams\n  DOB: 22 Jun 1990 (Age 34)\n  License: FL W220-220-90-062-0\n  Years Licensed: 16\n  MVR: 1 minor violation (speeding Jan 2023)\n  Hire Date: 17 Mar 2025\n  Primary Vehicle: 2024 Ram ProMaster City\n\nBILLING: ACH from account on file. Pro-rata to be calculated.\nPolicy Expiry: 01 Feb 2026 (~10.5 months remaining)",
  },
  {
    id: "EMAIL-004",
    from: "patricia.nguyen88@gmail.com",
    subject: "Renewal Instructions - Policy HO3-2024-34821 - Need Changes Before Renewal",
    received: "Thu, 20 Mar 2025 19:22:08",
    type: "Renewal Change",
    product: "HO-3 Homeowners",
    badge: "REN",
    badgeColor: PURPLE,
    preview: "My homeowners policy renews April 28. I have a new address, new house, want to increase coverage and add pool...",
    body: "From: patricia.nguyen88@gmail.com\nTo: renewals@gwpolicycenter.internal\nDate: Thu, 20 Mar 2025 19:22:08 -0500\nSubject: Renewal Instructions - Policy HO3-2024-34821\n\nEXISTING POLICY: HO3-2024-34821\nRenewal Date: 28 April 2025\n\nCHANGES REQUESTED AT RENEWAL:\n\n1. NEW PROPERTY ADDRESS\n   Old: 5540 NW 12th Street, Miami FL 33126\n   New: 8821 Fontainebleau Blvd, Miami FL 33172\n\n2. NEW PROPERTY DETAILS\n   Year Built: 2005\n   Square Footage: 2,650 sq ft (was 1,840)\n   Construction: CBS (Concrete Block Structure)\n   Roof: Flat/Built-up, replaced 2021 (4 years old)\n   Foundation: Slab on grade\n\n3. COVERAGE CHANGES\n   Increase Coverage A from $285,000 to $420,000\n   Add swimming pool (in-ground 15x30ft, screened, fenced)\n   Add home office endorsement (approx $8,000 equipment)\n\n4. KEEP SAME\n   Deductibles ($1,000 all-peril, 2% hurricane)\n   Liability ($300,000)\n   Payment method (credit card ending 4821)\n\n5. CONTACT UPDATE\n   New mobile: (786) 441-9920\n\n6. MORTGAGE\n   REMOVE: Chase mortgage (old property)\n   ADD: Wells Fargo Home Mortgage, Loan WF-2025-MIA-38821\n        PO Box 10335, Des Moines IA 50306",
  },
  {
    id: "EMAIL-005",
    from: "cfo@buildright-construction.com",
    subject: "Workers Compensation New Submission - BuildRight Construction - Effective 01 Apr 2025",
    received: "Fri, 21 Mar 2025 11:08:35",
    type: "New Business",
    product: "Workers Compensation",
    badge: "NB",
    badgeColor: GREEN,
    preview: "WC submission for construction firm, 68 employees, $3.99M payroll, FL+GA operations. Exp mod 0.88...",
    body: "From: cfo@buildright-construction.com\nTo: newbusiness@gwpolicycenter.internal\nDate: Fri, 21 Mar 2025 11:08:35 -0500\nSubject: Workers Compensation New Submission - BuildRight Construction\n\nNEW BUSINESS SUBMISSION -- WORKERS COMPENSATION\nSubmission Reference: SUB-2025-NB-WC-0088\nStates: FL (Primary) / GA (Secondary)\n\nEMPLOYER\n  BuildRight Construction Inc.\n  FEIN: 47-3821104\n  2800 NW 107th Avenue Suite 300, Doral FL 33172\n  NAICS 236220 (Commercial/Institutional Building Construction)\n  Years in Business: 14\n\nEXPERIENCE MODIFIER\n  NCCI Mod: 0.88 (favourable -- below 1.00)\n\nPAYROLL BY CLASS\n  FL:\n    5403 Carpentry: 28 workers, $1,540,000\n    5645 Carpentry-Dwellings: 12 workers, $660,000\n    5606 Exec Supervisors: 8 workers, $640,000\n    8742 Outside Sales: 4 workers, $280,000\n    8810 Clerical: 6 workers, $270,000\n  GA:\n    5403 Carpentry: 8 workers, $440,000\n    5606 Supervisors: 2 workers, $160,000\n  TOTAL: 68 employees, $3,990,000 payroll\n\nPRIOR INSURANCE\n  Employers Holdings EHI-FL-2024-WC-88341, $148,000 premium\n  Reason: Carrier exiting FL market\n\nLOSS HISTORY (5yr)\n  2024: 2 claims $14,800 / 2023: 1 claim $8,200\n  2022: 3 claims $22,400 / 2021: 1 claim $4,100 / 2020: $0\n  5yr total: $49,500\n\nREQUESTED LIMITS\n  Statutory FL + $1,000,000 each accident\n  Employer Liability: $1M/$1M/$1M\n  Effective: 01 Apr 2025",
  },
];

// ── Parsed policy data keyed by email ID ──────────────────────────────────────
var PARSED_RESULTS = {
  "EMAIL-001": {
    confidence: 96,
    transactionType: "New Business",
    product: "Personal Auto",
    gwAction: "Create PolicyPeriod + PersonalAutoLine + 2 Drivers + 2 Vehicles",
    processingTime: "4.2s",
    validationStatus: "READY TO BIND",
    validationColor: GREEN,
    extractedFields: {
      "Named Insured": "Elena Rivera",
      "Co-Insured": "Miguel Rivera (Spouse)",
      "DOB": "14 Sep 1982",
      "Address": "4421 SW 87th Avenue, Miami FL 33165",
      "Effective Date": "01 Apr 2025",
      "Expiration Date": "01 Apr 2026",
      "Product": "PersonalAutoLine (PALine)",
      "Payment Plan": "Monthly EFT",
      "Prior Carrier": "State Farm (SF-FL-2024-884421)",
      "Prior Continuous Insurance": "7 years",
    },
    drivers: [
      { name:"Elena Rivera",  dob:"14 Sep 1982", license:"R220-491-82-140-0 FL", mvr:"Clean", relationship:"Named Insured", status:"OK" },
      { name:"Miguel Rivera", dob:"08 Jan 1980", license:"R220-810-80-089-0 FL", mvr:"Clean", relationship:"Spouse",        status:"OK" },
    ],
    vehicles: [
      { desc:"2021 Toyota Camry LE", vin:"4T1B11HK6MU012345", use:"Commute 14,500mi", ownership:"Financed -- BofA lienholder", status:"OK" },
      { desc:"2019 Honda CR-V EX AWD", vin:"2HKRW2H50KH512345", use:"Pleasure 8,200mi", ownership:"Owned outright", status:"OK" },
    ],
    coverages: [
      { name:"Bodily Injury",              value:"$250k/$500k",  status:"OK"      },
      { name:"Property Damage",            value:"$100,000",     status:"OK"      },
      { name:"Uninsured Motorist BI",      value:"$250k/$500k Stacked",status:"OK"},
      { name:"PIP (FL mandatory)",         value:"$10,000",      status:"OK"      },
      { name:"Medical Payments",           value:"$5,000",       status:"OK"      },
      { name:"Comprehensive",              value:"ACV/$500",     status:"OK"      },
      { name:"Collision",                  value:"ACV/$500",     status:"OK"      },
      { name:"Rental Reimbursement",       value:"$40/day",      status:"OK"      },
    ],
    gwPayload: {
      "PolicyPeriod.BaseState":            "FL",
      "PolicyPeriod.ProductCode":          "PALine",
      "PolicyPeriod.PeriodStart":          "2025-04-01",
      "PolicyPeriod.PeriodEnd":            "2026-04-01",
      "PersonalAutoLine.PaymentPlan":      "MonthlyEFT",
      "NamedInsured.FirstName":            "Elena",
      "NamedInsured.LastName":             "Rivera",
      "NamedInsured.DOB":                  "1982-09-14",
      "NamedInsured.PrimaryAddress.Line1": "4421 SW 87th Avenue",
      "NamedInsured.PrimaryAddress.City":  "Miami",
      "NamedInsured.PrimaryAddress.State": "FL",
      "NamedInsured.PrimaryAddress.Zip":   "33165",
      "Driver[0].FirstName":               "Elena",
      "Driver[0].LastName":                "Rivera",
      "Driver[0].LicenseNumber":           "R220-491-82-140-0",
      "Driver[0].LicenseState":            "FL",
      "Driver[0].MVRStatus":               "Clean",
      "Driver[1].FirstName":               "Miguel",
      "Driver[1].LastName":                "Rivera",
      "Driver[1].LicenseNumber":           "R220-810-80-089-0",
      "PersonalVehicle[0].Year":           "2021",
      "PersonalVehicle[0].Make":           "Toyota",
      "PersonalVehicle[0].Model":          "Camry",
      "PersonalVehicle[0].VIN":            "4T1B11HK6MU012345",
      "PersonalVehicle[0].GarageZip":      "33165",
      "PersonalVehicle[1].Year":           "2019",
      "PersonalVehicle[1].Make":           "Honda",
      "PersonalVehicle[1].Model":          "CR-V",
      "PersonalVehicle[1].VIN":            "2HKRW2H50KH512345",
    },
    flags: [
      { type:"INFO",    msg:"Continuous insurance discount eligible -- 7 years prior coverage. Apply discount at rating." },
      { type:"INFO",    msg:"Multi-vehicle discount applicable -- 2 vehicles on same policy." },
      { type:"ACTION",  msg:"Lienholder BofA must be added as loss payee on Vehicle 1 before bind." },
      { type:"INFO",    msg:"Good driver discount applicable to both Elena and Miguel Rivera (clean MVR)." },
    ],
  },
  "EMAIL-002": {
    confidence: 94,
    transactionType: "New Business",
    product: "HO-3 Homeowners",
    gwAction: "Create PolicyPeriod + HomeownersLine + HOLocation + 6 Coverages + Scheduled Items",
    processingTime: "5.1s",
    validationStatus: "NEEDS REVIEW",
    validationColor: AMBER,
    extractedFields: {
      "Named Insured": "James Wei-Chen",
      "Co-Insured": "Lily Chen",
      "Property Address": "4820 Brickell Avenue Unit 48A, Miami FL 33131",
      "Property Type": "High-Rise Condominium (48th floor)",
      "Year Built": "2018",
      "Construction": "Reinforced Concrete / Steel Frame",
      "Sq Footage": "4,200 sq ft",
      "Effective Date": "15 Apr 2025",
      "Coverage A": "$1,850,000 RCV",
      "Hurricane Deductible": "5% requested buyback to 2% -- REVIEW",
      "Mortgagee": "JPMorgan Private Bank",
    },
    drivers: [],
    vehicles: [],
    coverages: [
      { name:"Coverage A -- Dwelling",        value:"$1,850,000 RCV", status:"OK"     },
      { name:"Inflation Guard",               value:"8%",             status:"OK"     },
      { name:"Ordinance or Law",              value:"25% ($462,500)", status:"OK"     },
      { name:"Coverage C -- Personal Property",value:"$420,000 RCV", status:"OK"     },
      { name:"Coverage D -- Loss of Use",     value:"$370,000",       status:"OK"     },
      { name:"Coverage E -- Liability",       value:"$500,000",       status:"OK"     },
      { name:"Hurricane Deductible",          value:"5% -- buyback to 2% requested",  status:"REVIEW" },
      { name:"Fine Art (Scheduled)",          value:"$180,000",       status:"OK"     },
      { name:"Jewellery (Scheduled)",         value:"$95,000",        status:"OK"     },
    ],
    gwPayload: {
      "PolicyPeriod.BaseState":              "FL",
      "PolicyPeriod.ProductCode":            "HomeownersLine_HOE",
      "PolicyPeriod.PeriodStart":            "2025-04-15",
      "NamedInsured.FirstName":              "James",
      "NamedInsured.LastName":               "Wei-Chen",
      "HOLocation_HOE.AddressLine1":         "4820 Brickell Avenue Unit 48A",
      "HOLocation_HOE.City":                 "Miami",
      "HOLocation_HOE.State":                "FL",
      "HOLocation_HOE.ConstructionType":     "Masonry",
      "HOLocation_HOE.YearBuilt":            "2018",
      "HOLocation_HOE.SquareFootage":        "4200",
      "DwellingCov_HOE.CovALimit":           "1850000",
      "DwellingCov_HOE.ValuationMethod":     "ReplacementCost",
      "DwellingCov_HOE.InflationGuard":      "8",
      "DwellingCov_HOE.OrdinanceLaw":        "25",
      "PersonalPropertyCov_HOE.CovCLimit":   "420000",
      "PersonalLiabCov_HOE.LiabilityLimit":  "500000",
      "Mortgagee[0].Name":                   "JPMorgan Private Bank",
      "Mortgagee[0].LoanNumber":             "JPM-2025-MIA-04490",
    },
    flags: [
      { type:"REVIEW",  msg:"Hurricane deductible buyback from 5% to 2% requested -- requires underwriter approval for FL Coastal Zone 1 property." },
      { type:"ACTION",  msg:"Scheduled property appraisals for art ($180k) and jewellery ($95k) must be reviewed by underwriter before bind." },
      { type:"ACTION",  msg:"HOA master policy must be reviewed to confirm building envelope coverage. Do not overlap Coverage A with HOA dwelling coverage." },
      { type:"INFO",    msg:"Closing date 10 Apr 2025 -- priority processing required. Policy must be bound before closing date." },
      { type:"INFO",    msg:"Customer also purchasing $5M Personal Umbrella -- cross-reference and ensure underlying limits meet umbrella requirements." },
    ],
  },
  "EMAIL-003": {
    confidence: 98,
    transactionType: "Mid-Term Endorsement",
    product: "Commercial Auto",
    gwAction: "Update PolicyPeriod CA-2024-11203 -- Add Vehicle + Add Driver + Add Additional Insured",
    processingTime: "3.8s",
    validationStatus: "MVR PENDING",
    validationColor: ORANGE,
    extractedFields: {
      "Existing Policy": "CA-2024-11203",
      "Named Insured": "Metro Plumbing & HVAC LLC",
      "Endorsement Type": "Add Vehicle + Add Driver",
      "Effective Date": "21 Mar 2025 (URGENT)",
      "New Vehicle": "2024 Ram ProMaster City VIN ZFBHRFAB4R7A00123",
      "New Driver": "Darius Williams DOB 22 Jun 1990",
      "MVR Status": "1 minor violation (speeding Jan 2023)",
      "Additional Insured": "Ram Commercial Fleet Leasing",
    },
    drivers: [
      { name:"Darius Williams", dob:"22 Jun 1990", license:"W220-220-90-062-0 FL", mvr:"1 minor -- speeding Jan 2023", relationship:"Employee Driver", status:"REVIEW" },
    ],
    vehicles: [
      { desc:"2024 Ram ProMaster City Cargo", vin:"ZFBHRFAB4R7A00123", use:"Commercial Service 28,000mi", ownership:"Leased -- Ram Commercial Fleet", status:"OK" },
    ],
    coverages: [
      { name:"Commercial Auto Liability (CSL)", value:"$1,000,000 (match fleet)", status:"OK"     },
      { name:"Comprehensive",                   value:"ACV / $1,000",             status:"OK"     },
      { name:"Collision",                        value:"ACV / $2,500",             status:"OK"     },
      { name:"UM/UIM",                           value:"$1,000,000 (match fleet)", status:"OK"     },
      { name:"Loan/Lease Payoff",                value:"Add",                      status:"OK"     },
      { name:"Additional Insured",               value:"Ram Commercial Fleet Leasing",status:"ACTION"},
    ],
    gwPayload: {
      "ExistingPolicy":                      "CA-2024-11203",
      "TransactionType":                     "PolicyChange",
      "EffectiveDate":                       "2025-03-21",
      "CommercialVehicle.Year":              "2024",
      "CommercialVehicle.Make":              "Ram",
      "CommercialVehicle.Model":             "ProMaster City",
      "CommercialVehicle.VIN":               "ZFBHRFAB4R7A00123",
      "CommercialVehicle.GVW_Class":         "2B",
      "CommercialVehicle.AnnualMileage":     "28000",
      "CommercialVehicle.VehicleUse":        "CommercialDelivery",
      "CommercialDriver.FirstName":          "Darius",
      "CommercialDriver.LastName":           "Williams",
      "CommercialDriver.DOB":                "1990-06-22",
      "CommercialDriver.LicenseNumber":      "W220-220-90-062-0",
      "CommercialDriver.HireDate":           "2025-03-17",
      "AdditionalInsured.Name":              "Ram Commercial Fleet Leasing",
      "ProRataDays":                         "316",
    },
    flags: [
      { type:"ACTION",  msg:"MVR for Darius Williams must be received and reviewed before binding. 1 minor violation noted -- confirm surcharge applied." },
      { type:"ACTION",  msg:"Additional insured certificate for Ram Commercial Fleet Leasing required at bind." },
      { type:"INFO",    msg:"Fleet now at 4 vehicles -- FMCSA 4-vehicle threshold review recommended. See previous FNOL Triage analysis." },
      { type:"INFO",    msg:"Loan/Lease Payoff coverage added for leased vehicle -- standard for commercial fleet leases." },
      { type:"REVIEW",  msg:"Tools/equipment value ~$18,000 noted by insured. Advise Inland Marine floater for scheduled equipment coverage." },
    ],
  },
  "EMAIL-004": {
    confidence: 91,
    transactionType: "Renewal Change",
    product: "HO-3 Homeowners",
    gwAction: "Update Renewal PolicyPeriod HO3-2024-34821 -- Change Location + Increase CovA + Add Pool + Update Mortgagee",
    processingTime: "4.6s",
    validationStatus: "NEEDS REVIEW",
    validationColor: AMBER,
    extractedFields: {
      "Existing Policy": "HO3-2024-34821",
      "Renewal Date": "28 April 2025",
      "Old Property": "5540 NW 12th Street, Miami FL 33126",
      "New Property": "8821 Fontainebleau Blvd, Miami FL 33172",
      "New Coverage A": "$420,000 (was $285,000 -- +47%)",
      "Pool Declared": "Yes -- in-ground 15x30ft, screened, fenced",
      "Home Office": "~$8,000 equipment",
      "Mortgagee Change": "Chase removed / Wells Fargo added",
      "New Phone": "(786) 441-9920",
    },
    drivers: [],
    vehicles: [],
    coverages: [
      { name:"Coverage A -- Dwelling", value:"$420,000 (increased from $285,000)", status:"OK"     },
      { name:"All-Peril Deductible",   value:"$1,000 (unchanged)",                 status:"OK"     },
      { name:"Hurricane Deductible",   value:"2% of new CovA = $8,400",            status:"REVIEW" },
      { name:"Personal Liability",     value:"$300,000 (unchanged)",               status:"REVIEW" },
      { name:"Pool Endorsement",       value:"Add -- in-ground pool declared",      status:"ACTION" },
      { name:"Home Office Endorsement",value:"~$8,000 equipment -- pending",        status:"ACTION" },
    ],
    gwPayload: {
      "ExistingPolicy":                   "HO3-2024-34821",
      "TransactionType":                  "RenewalChange",
      "RenewalEffectiveDate":             "2025-04-28",
      "HOLocation_HOE.AddressLine1":      "8821 Fontainebleau Blvd",
      "HOLocation_HOE.City":              "Miami",
      "HOLocation_HOE.State":             "FL",
      "HOLocation_HOE.Zip":               "33172",
      "HOLocation_HOE.YearBuilt":         "2005",
      "HOLocation_HOE.SquareFootage":     "2650",
      "HOLocation_HOE.RoofAgeMonths":     "48",
      "DwellingCov_HOE.CovALimit":        "420000",
      "HOLocation_HOE.PoolPresent":       "true",
      "NamedInsured.MobilePhone":         "7864419920",
      "OldMortgagee":                     "Chase -- REMOVE",
      "NewMortgagee.Name":                "Wells Fargo Home Mortgage",
      "NewMortgagee.LoanNumber":          "WF-2025-MIA-38821",
    },
    flags: [
      { type:"ACTION",  msg:"Property address has changed -- this is a new risk location. Full new-location underwriting required. Run WildfireScore, FloodZone, and CoastalWindZone lookups for 8821 Fontainebleau Blvd 33172." },
      { type:"REVIEW",  msg:"Coverage A increased 47% ($285k to $420k). Run replacement cost estimator for new property before binding renewal." },
      { type:"REVIEW",  msg:"Pool added -- FL Statute 515.29 barrier compliance documentation required. Liability limit $300k is LOW for pool owner -- recommend increase to $500k and umbrella discussion." },
      { type:"ACTION",  msg:"Hurricane deductible recalculates to $8,400 (2% of $420k). Confirm customer awareness -- re-issue FL Hurricane Deductible Disclosure Form HO0125FL." },
      { type:"INFO",    msg:"Home office endorsement requested for ~$8,000. Standard HO-3 provides $2,500 limit on business property. Add Business Property endorsement or confirm Home Office Endorsement." },
    ],
  },
  "EMAIL-005": {
    confidence: 99,
    transactionType: "New Business",
    product: "Workers Compensation",
    gwAction: "Create PolicyPeriod + WCLine + 7 Payroll Classifications (FL+GA) + 3 Officers",
    processingTime: "6.2s",
    validationStatus: "READY TO QUOTE",
    validationColor: BLUE,
    extractedFields: {
      "Named Insured": "BuildRight Construction Inc.",
      "FEIN": "47-3821104",
      "Address": "2800 NW 107th Avenue Suite 300, Doral FL 33172",
      "Effective Date": "01 Apr 2025",
      "States": "FL (primary) / GA (secondary)",
      "NCCI Experience Mod": "0.88 (favourable)",
      "Total Employees": "68",
      "Total Payroll": "$3,990,000",
      "Prior Carrier": "Employers Holdings (carrier exiting FL)",
      "5yr Loss Total": "$49,500",
    },
    drivers: [],
    vehicles: [],
    coverages: [
      { name:"FL Workers Compensation",    value:"Statutory",           status:"OK" },
      { name:"GA Workers Compensation",    value:"Statutory",           status:"OK" },
      { name:"Employer Liability (EL1)",   value:"$1,000,000/accident", status:"OK" },
      { name:"Employer Liability (EL2)",   value:"$1,000,000 disease (policy)", status:"OK" },
      { name:"Employer Liability (EL3)",   value:"$1,000,000 disease (each employee)", status:"OK" },
    ],
    gwPayload: {
      "PolicyPeriod.BaseState":             "FL",
      "PolicyPeriod.ProductCode":           "WorkersComp",
      "PolicyPeriod.PeriodStart":           "2025-04-01",
      "PolicyPeriod.PeriodEnd":             "2026-04-01",
      "NamedInsured.OfficialName":          "BuildRight Construction Inc.",
      "NamedInsured.FEIN":                  "47-3821104",
      "WCLine.ExperienceMod":               "0.88",
      "WCLine.ExperienceModSource":         "NCCI",
      "WCLine.FL.Class[5403].Payroll":      "1540000",
      "WCLine.FL.Class[5403].Workers":      "28",
      "WCLine.FL.Class[5645].Payroll":      "660000",
      "WCLine.FL.Class[5645].Workers":      "12",
      "WCLine.FL.Class[5606].Payroll":      "640000",
      "WCLine.FL.Class[8742].Payroll":      "280000",
      "WCLine.FL.Class[8810].Payroll":      "270000",
      "WCLine.GA.Class[5403].Payroll":      "440000",
      "WCLine.GA.Class[5606].Payroll":      "160000",
      "WCLine.EmployerLiability.EL1":       "1000000",
      "WCLine.EmployerLiability.EL2":       "1000000",
      "WCLine.EmployerLiability.EL3":       "1000000",
    },
    flags: [
      { type:"INFO",    msg:"Experience Mod 0.88 verified via NCCI. Apply 12% credit to base manual premium at rating." },
      { type:"INFO",    msg:"Multi-state policy FL + GA. Confirm producer is licensed in both FL and GA." },
      { type:"INFO",    msg:"5-year loss total $49,500 on $3.99M payroll = 1.24% loss ratio. Well below threshold for additional surcharge." },
      { type:"ACTION",  msg:"Safety programme documentation received. Apply safety credit at underwriting discretion (up to 5%)." },
      { type:"INFO",    msg:"Prior carrier exiting FL market -- no adverse selection issue. Standard FL WC market move." },
    ],
  },
};

var PHASES = [
  "Parsing email headers and body structure...",
  "Extracting named insured and contact details...",
  "Identifying policy type, product, and transaction...",
  "Mapping coverage requests to GW entity fields...",
  "Running validation and flag analysis...",
  "Building GW PolicyCenter API payload...",
];

var FLAG_THEME = {
  ACTION: { color:RED,    bg:"#FDECEA", icon:"!" },
  REVIEW: { color:AMBER,  bg:"#FFF8EC", icon:"?" },
  INFO:   { color:BLUE,   bg:"#EBF2FF", icon:"i" },
};

function NTTLogo() {
  return (
    <div style={{ display:"flex", flexDirection:"column", lineHeight:1 }}>
      <div style={{ display:"flex", alignItems:"baseline", gap:3 }}>
        <span style={{ fontFamily:"Arial Black,Arial", fontWeight:900, fontSize:20, color:BLUE }}>NTT</span>
        <span style={{ fontFamily:"Arial,sans-serif", fontWeight:700, fontSize:16, color:BLUE }}>DATA</span>
      </div>
      <div style={{ height:2, background:RED, marginTop:2, borderRadius:1 }}/>
    </div>
  );
}

export default function App() {
  var [selected,   setSelected]   = useState(null);
  var [result,     setResult]     = useState(null);
  var [loading,    setLoading]    = useState(false);
  var [phaseIdx,   setPhaseIdx]   = useState(0);
  var [activeTab,  setActiveTab]  = useState("extracted");
  var [doneMap,    setDoneMap]    = useState({});
  var [showRaw,    setShowRaw]    = useState(false);

  var processedCount = Object.keys(doneMap).length;
  var actionCount    = Object.values(doneMap).reduce(function(s,r) {
    return s + r.flags.filter(function(f) { return f.type==="ACTION"; }).length;
  }, 0);
  var reviewCount    = Object.values(doneMap).reduce(function(s,r) {
    return s + r.flags.filter(function(f) { return f.type==="REVIEW"; }).length;
  }, 0);

  function runParse(email) {
    if (loading) return;
    setSelected(email);
    setResult(null);
    setLoading(true);
    setActiveTab("extracted");
    setShowRaw(false);
    setPhaseIdx(0);
    var p = 0;
    function tick() {
      p++; setPhaseIdx(p);
      if (p < PHASES.length - 1) setTimeout(tick, 550);
    }
    setTimeout(tick, 550);
    setTimeout(function() {
      var data = PARSED_RESULTS[email.id];
      setResult(data);
      setDoneMap(function(prev) { var n = Object.assign({}, prev); n[email.id] = data; return n; });
      setLoading(false);
    }, 3400);
  }

  return (
    <div style={{ fontFamily:"'Segoe UI',Arial,sans-serif", background:G100, minHeight:"100vh", display:"flex", flexDirection:"column" }}>

      {/* Header */}
      <div style={{ background:WHITE, borderBottom:"3px solid "+BLUE, padding:"10px 24px", display:"flex", alignItems:"center", justifyContent:"space-between", boxShadow:"0 2px 6px rgba(0,0,0,0.07)", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:18 }}>
          <NTTLogo/>
          <div style={{ width:1, height:30, background:G200 }}/>
          <div>
            <div style={{ fontSize:14, fontWeight:700, color:BLUE }}>Policy Email Ingestor</div>
            <div style={{ fontSize:10, color:G600 }}>AI-Powered Email-to-PolicyCenter -- GW AMS Accelerator</div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:5, marginLeft:8 }}>
            <div style={{ width:8, height:8, borderRadius:"50%", background:GREEN }}/>
            <span style={{ fontSize:10, color:GREEN, fontWeight:700 }}>Inbox Monitoring Active</span>
          </div>
        </div>
        <div style={{ display:"flex", gap:20 }}>
          {[
            { v:SAMPLE_EMAILS.length, l:"In Inbox",    c:BLUE   },
            { v:processedCount,       l:"Processed",   c:GREEN  },
            { v:actionCount,          l:"Actions Due", c:RED    },
            { v:reviewCount,          l:"For Review",  c:AMBER  },
          ].map(function(s) {
            return (
              <div key={s.l} style={{ textAlign:"center" }}>
                <div style={{ fontSize:20, fontWeight:800, color:s.c, lineHeight:1 }}>{s.v}</div>
                <div style={{ fontSize:9, color:G400, textTransform:"uppercase", letterSpacing:1 }}>{s.l}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display:"flex", flex:1, overflow:"hidden" }}>

        {/* Left -- inbox */}
        <div style={{ width:340, background:WHITE, borderRight:"1px solid "+G200, display:"flex", flexDirection:"column", flexShrink:0 }}>
          <div style={{ padding:"12px 14px", borderBottom:"1px solid "+G200, background:G100 }}>
            <div style={{ fontSize:10, fontWeight:700, color:G400, letterSpacing:2 }}>POLICY INBOX ({SAMPLE_EMAILS.length})</div>
          </div>
          <div style={{ overflowY:"auto", flex:1 }}>
            {SAMPLE_EMAILS.map(function(email) {
              var isAct    = selected && selected.id === email.id;
              var cached   = doneMap[email.id];
              var hasFlags = cached ? cached.flags.some(function(f) { return f.type==="ACTION"; }) : false;
              return (
                <div key={email.id} onClick={function() { runParse(email); }}
                  style={{ padding:"13px 14px", borderBottom:"1px solid "+G200, cursor:loading?"not-allowed":"pointer", background:isAct?"#EBF2FF":WHITE, borderLeft:"3px solid "+(isAct?BLUE:cached?"transparent":G200), opacity:loading&&!isAct?0.5:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                    <div style={{ display:"flex", gap:6, alignItems:"center" }}>
                      <span style={{ fontSize:9, fontWeight:700, color:WHITE, background:email.badgeColor, borderRadius:3, padding:"1px 6px" }}>{email.badge}</span>
                      <span style={{ fontSize:9, color:G600, border:"1px solid "+G200, borderRadius:3, padding:"0 5px" }}>{email.product}</span>
                      {cached && <span style={{ fontSize:9, color:WHITE, background:cached.validationColor, borderRadius:3, padding:"0 5px" }}>Parsed</span>}
                      {hasFlags && <span style={{ fontSize:9, color:WHITE, background:RED, borderRadius:3, padding:"0 5px" }}>!</span>}
                    </div>
                    <span style={{ fontSize:9, color:G400 }}>{email.received.split(" ")[0]}</span>
                  </div>
                  <div style={{ fontSize:10, fontWeight:700, color:G800, marginBottom:2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{email.subject}</div>
                  <div style={{ fontSize:10, color:G400, marginBottom:4 }}>{email.from}</div>
                  <div style={{ fontSize:10, color:G600, lineHeight:1.5, display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>{email.preview}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex:1, overflowY:"auto", padding:"18px 22px" }}>

          {!selected && !loading && (
            <div style={{ textAlign:"center", paddingTop:80, opacity:0.4 }}>
              <div style={{ fontSize:48, marginBottom:12 }}>&#128139;</div>
              <div style={{ fontSize:15, fontWeight:700, color:G800 }}>Select an email to parse</div>
              <div style={{ fontSize:12, color:G600, marginTop:6, lineHeight:1.8, maxWidth:460, margin:"6px auto 0" }}>
                The Policy Email Ingestor reads incoming emails, extracts all policy data, maps fields to GW PolicyCenter entities, validates the request, and generates the API payload ready to post to your GW instance.
              </div>
            </div>
          )}

          {loading && selected && (
            <div style={{ maxWidth:700 }}>
              <div style={{ background:WHITE, border:"1px solid "+G200, borderRadius:10, padding:"12px 16px", marginBottom:14 }}>
                <div style={{ fontSize:9, color:G400 }}>PARSING EMAIL</div>
                <div style={{ fontSize:13, fontWeight:700, color:G800, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{selected.subject}</div>
                <div style={{ fontSize:10, color:G600 }}>{selected.from}</div>
              </div>
              <div style={{ background:WHITE, borderRadius:12, padding:"22px 20px", border:"1px solid "+G200 }}>
                <div style={{ fontSize:13, color:BLUE, fontWeight:700, marginBottom:18 }}>AI parsing email...</div>
                {PHASES.map(function(label, i) {
                  var done = i < phaseIdx;
                  var act  = i === phaseIdx;
                  var pct  = [17,33,50,67,83,100][i];
                  return (
                    <div key={i} style={{ marginBottom:12 }}>
                      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:4 }}>
                        <span style={{ fontSize:11, color:act?BLUE:done?GREEN:G400, fontWeight:act?700:400 }}>
                          {done?"v ":act?"> ":"o "}{label}
                        </span>
                        <span style={{ fontSize:10, color:G400 }}>{done||act?pct:0}%</span>
                      </div>
                      <div style={{ height:4, background:G200, borderRadius:4 }}>
                        <div style={{ height:"100%", width:(done||act)?pct+"%":"0%", background:done?GREEN:act?BLUE:"transparent", borderRadius:4, transition:"width 0.5s" }}/>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {!loading && result && selected && (
            <div style={{ maxWidth:900 }}>

              {/* Email header */}
              <div style={{ background:WHITE, border:"1px solid "+G200, borderRadius:10, padding:"12px 16px", marginBottom:12 }}>
                <div style={{ display:"flex", gap:10, marginBottom:6 }}>
                  <span style={{ fontSize:9, fontWeight:700, color:WHITE, background:selected.badgeColor, borderRadius:3, padding:"1px 6px" }}>{selected.badge}</span>
                  <span style={{ fontSize:9, color:G600, border:"1px solid "+G200, borderRadius:3, padding:"0 5px" }}>{selected.product}</span>
                  <span style={{ fontSize:9, fontWeight:700, color:result.validationColor, border:"1px solid "+result.validationColor, borderRadius:3, padding:"0 5px" }}>{result.validationStatus}</span>
                </div>
                <div style={{ fontSize:13, fontWeight:700, color:G800, marginBottom:3, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{selected.subject}</div>
                <div style={{ fontSize:10, color:G600 }}>From: {selected.from} | Received: {selected.received}</div>
                <button onClick={function() { setShowRaw(!showRaw); }}
                  style={{ marginTop:8, fontSize:9, padding:"3px 10px", background:G100, border:"1px solid "+G200, borderRadius:5, color:G600, cursor:"pointer" }}>
                  {showRaw?"Hide":"Show"} Raw Email
                </button>
                {showRaw && (
                  <pre style={{ marginTop:8, fontSize:9.5, color:G800, background:G100, padding:12, borderRadius:7, overflowX:"auto", lineHeight:1.6, whiteSpace:"pre-wrap", maxHeight:300, overflowY:"auto" }}>
                    {selected.body}
                  </pre>
                )}
              </div>

              {/* Result banner */}
              <div style={{ marginBottom:14, padding:"12px 16px", background:WHITE, border:"2px solid "+result.validationColor, borderRadius:11, display:"flex", gap:14, flexWrap:"wrap", alignItems:"center" }}>
                <div style={{ textAlign:"center", minWidth:60 }}>
                  <div style={{ fontSize:28, fontWeight:800, color:result.validationColor }}>{result.confidence}%</div>
                  <div style={{ fontSize:9, color:G400 }}>CONFIDENCE</div>
                </div>
                <div style={{ width:1, height:48, background:G200 }}/>
                <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
                  {[
                    { l:"Transaction",   v:result.transactionType,                    c:BLUE   },
                    { l:"Product",       v:result.product,                             c:PURPLE },
                    { l:"GW Action",     v:result.gwAction,                            c:TEAL   },
                    { l:"Parse Time",    v:result.processingTime,                      c:GREEN  },
                    { l:"Flags",         v:result.flags.length+" total",               c:AMBER  },
                  ].map(function(m) {
                    return (
                      <div key={m.l} style={{ minWidth:0 }}>
                        <div style={{ fontSize:9, color:G400 }}>{m.l}</div>
                        <div style={{ fontSize:11, fontWeight:700, color:m.c }}>{m.v}</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tabs */}
              <div style={{ display:"flex", marginBottom:14, borderBottom:"2px solid "+G200, flexWrap:"wrap" }}>
                {[
                  { k:"extracted",  l:"Extracted Fields" },
                  { k:"coverages",  l:"Coverages" },
                  { k:"drivers",    l:"Drivers/Vehicles" },
                  { k:"flags",      l:"Flags + Validation ("+result.flags.length+")" },
                  { k:"payload",    l:"GW API Payload" },
                ].map(function(tab) {
                  var a = activeTab === tab.k;
                  return (
                    <button key={tab.k} onClick={function() { setActiveTab(tab.k); }}
                      style={{ background:"transparent", border:"none", borderBottom:"3px solid "+(a?BLUE:"transparent"), color:a?BLUE:G600, padding:"7px 12px", fontSize:11, fontWeight:a?700:400, cursor:"pointer", marginBottom:-2 }}>
                      {tab.l}
                    </button>
                  );
                })}
              </div>

              {/* Extracted Fields */}
              {activeTab === "extracted" && (
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:8 }}>
                  {Object.keys(result.extractedFields).map(function(key) {
                    return (
                      <div key={key} style={{ background:WHITE, borderRadius:8, padding:"10px 12px", border:"1px solid "+G200 }}>
                        <div style={{ fontSize:9, color:G400, marginBottom:3, textTransform:"uppercase", letterSpacing:1 }}>{key}</div>
                        <div style={{ fontSize:12, fontWeight:600, color:G800 }}>{result.extractedFields[key]}</div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Coverages */}
              {activeTab === "coverages" && (
                <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
                  {result.coverages.map(function(cov, i) {
                    var sc = cov.status==="OK"?GREEN:cov.status==="REVIEW"?AMBER:cov.status==="ACTION"?RED:G400;
                    return (
                      <div key={i} style={{ background:WHITE, borderRadius:8, padding:"11px 13px", border:"1px solid "+G200, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                        <div>
                          <div style={{ fontSize:12, fontWeight:600, color:G800 }}>{cov.name}</div>
                          <div style={{ fontSize:11, color:G600, marginTop:2 }}>{cov.value}</div>
                        </div>
                        <span style={{ fontSize:9, fontWeight:700, color:sc, border:"1px solid "+sc, borderRadius:3, padding:"2px 8px" }}>{cov.status}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Drivers/Vehicles */}
              {activeTab === "drivers" && (
                <div>
                  {result.drivers.length > 0 && (
                    <div style={{ marginBottom:14 }}>
                      <div style={{ fontSize:11, fontWeight:700, color:G400, marginBottom:8, letterSpacing:1 }}>DRIVERS</div>
                      {result.drivers.map(function(d, i) {
                        var sc = d.status==="OK"?GREEN:d.status==="REVIEW"?AMBER:RED;
                        return (
                          <div key={i} style={{ background:WHITE, borderRadius:8, padding:"11px 13px", border:"1px solid "+G200, marginBottom:7, display:"flex", justifyContent:"space-between" }}>
                            <div>
                              <div style={{ fontSize:12, fontWeight:700, color:G800 }}>{d.name} ({d.relationship})</div>
                              <div style={{ fontSize:10, color:G600 }}>DOB: {d.dob} | License: {d.license}</div>
                              <div style={{ fontSize:10, color:AMBER, marginTop:2 }}>MVR: {d.mvr}</div>
                            </div>
                            <span style={{ fontSize:9, fontWeight:700, color:sc, border:"1px solid "+sc, borderRadius:3, padding:"2px 8px", alignSelf:"flex-start" }}>{d.status}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {result.vehicles.length > 0 && (
                    <div>
                      <div style={{ fontSize:11, fontWeight:700, color:G400, marginBottom:8, letterSpacing:1 }}>VEHICLES</div>
                      {result.vehicles.map(function(v, i) {
                        var sc = v.status==="OK"?GREEN:v.status==="REVIEW"?AMBER:RED;
                        return (
                          <div key={i} style={{ background:WHITE, borderRadius:8, padding:"11px 13px", border:"1px solid "+G200, marginBottom:7, display:"flex", justifyContent:"space-between" }}>
                            <div>
                              <div style={{ fontSize:12, fontWeight:700, color:G800 }}>{v.desc}</div>
                              <div style={{ fontSize:10, color:G600 }}>VIN: {v.vin}</div>
                              <div style={{ fontSize:10, color:G600 }}>Use: {v.use} | Ownership: {v.ownership}</div>
                            </div>
                            <span style={{ fontSize:9, fontWeight:700, color:sc, border:"1px solid "+sc, borderRadius:3, padding:"2px 8px", alignSelf:"flex-start" }}>{v.status}</span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {result.drivers.length === 0 && result.vehicles.length === 0 && (
                    <div style={{ padding:"24px", textAlign:"center", color:G400, fontSize:12 }}>No drivers or vehicles for this policy type.</div>
                  )}
                </div>
              )}

              {/* Flags */}
              {activeTab === "flags" && (
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {result.flags.map(function(f, i) {
                    var ft = FLAG_THEME[f.type] || FLAG_THEME.INFO;
                    return (
                      <div key={i} style={{ background:ft.bg, borderRadius:9, padding:"11px 13px", border:"1px solid "+ft.color+"44", display:"flex", gap:10 }}>
                        <div style={{ width:20, height:20, borderRadius:"50%", background:ft.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:700, color:WHITE, flexShrink:0 }}>{ft.icon}</div>
                        <div>
                          <span style={{ fontSize:9, fontWeight:700, color:ft.color, marginRight:6 }}>{f.type}</span>
                          <span style={{ fontSize:11, color:G800 }}>{f.msg}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* GW API Payload */}
              {activeTab === "payload" && (
                <div>
                  <div style={{ fontSize:11, color:G600, marginBottom:10 }}>
                    Ready-to-post GW PolicyCenter REST API payload. In production, this posts to <code style={{ background:G100, padding:"1px 5px", borderRadius:3, fontSize:10 }}>POST /pc/rest/policyCenter/v1/submissions</code>
                  </div>
                  <pre style={{ fontSize:10.5, color:"#8EE0A0", background:"#1E2A3A", padding:16, borderRadius:10, overflowX:"auto", lineHeight:1.7, whiteSpace:"pre" }}>
                    {JSON.stringify(result.gwPayload, null, 2)}
                  </pre>
                  <div style={{ marginTop:10, display:"flex", gap:8 }}>
                    <div style={{ flex:1, padding:"10px 13px", background:"#E3FCEF", border:"1px solid "+GREEN, borderRadius:8 }}>
                      <div style={{ fontSize:10, fontWeight:700, color:GREEN, marginBottom:3 }}>POST endpoint</div>
                      <div style={{ fontSize:10, color:G800, fontFamily:"monospace" }}>POST /pc/rest/policyCenter/v1/submissions</div>
                    </div>
                    <div style={{ flex:1, padding:"10px 13px", background:"#EBF2FF", border:"1px solid "+LBLUE+"44", borderRadius:8 }}>
                      <div style={{ fontSize:10, fontWeight:700, color:BLUE, marginBottom:3 }}>Authentication</div>
                      <div style={{ fontSize:10, color:G800, fontFamily:"monospace" }}>Bearer token via GW AuthService</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{ background:WHITE, borderTop:"1px solid "+G200, padding:"6px 24px", display:"flex", alignItems:"center", gap:10, flexWrap:"wrap", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:5 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:GREEN }}/>
          <span style={{ fontSize:10, color:GREEN, fontWeight:700 }}>PoC -- Static Parsed Data</span>
        </div>
        {["Email Inbox","GW PolicyCenter","Claude Sonnet (Prod)","GW REST API (Prod)","Gmail/Outlook (Prod)"].map(function(t) {
          return <span key={t} style={{ fontSize:9, color:G600, border:"1px solid "+G200, padding:"2px 7px", borderRadius:3, background:G100 }}>{t}</span>;
        })}
        <span style={{ marginLeft:"auto", fontSize:10, color:G400 }}>NTT DATA -- Policy Email Ingestor 2025</span>
      </div>
    </div>
  );
}
