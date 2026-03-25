# GW Policy Email Ingestor
### NTT DATA -- Guidewire AMS Accelerator

AI-powered email-to-PolicyCenter pipeline. Reads incoming emails from agents, brokers, and insured customers, extracts all policy data, maps fields to GW PolicyCenter entities, validates the request, flags items requiring action, and generates the REST API payload ready to post directly to your GW instance.

---

## The Problem This Solves

Every GW AMS operation receives dozens of policy emails daily:

- Agents submitting new business with all policy details in free-text email
- Brokers sending structured or semi-structured submissions
- Insured customers emailing changes, renewal instructions, endorsements
- Direct submissions from carrier portals

Today this process is entirely manual: a data entry operator reads each email and types the information into PolicyCenter field by field. The Policy Email Ingestor eliminates that step entirely.

---

## Sample Policy Emails Included

Five realistic sample emails are included as `.txt` files in the `/sample-policies/` folder. These are the emails the PoC demonstrates parsing:

| File | Type | Product | Key Complexity |
|---|---|---|---|
| `email_01_PA_Rivera_NewBusiness.txt` | New Business | Personal Auto | 2 drivers, 2 vehicles, FL PIP stacking, lienholder |
| `email_02_HO3_Chen_HighValue.txt` | New Business | HO-3 Homeowners | $1.85M high-value condo, scheduled art/jewellery, hurricane deductible buyback |
| `email_03_CA_MetroPlumbing_Endorsement.txt` | Endorsement | Commercial Auto | Add vehicle + driver mid-term, FMCSA threshold, additional insured |
| `email_04_HO3_Nguyen_RenewalChanges.txt` | Renewal Change | HO-3 Homeowners | Property address change, coverage increase, pool declared, mortgagee swap |
| `email_05_WC_BuildRight_NewBusiness.txt` | New Business | Workers Compensation | 68 employees, $3.99M payroll, multi-state FL+GA, NCCI mod 0.88 |

---

## What the PoC Shows (5-Tab Result View)

After parsing each email the UI shows five tabs:

| Tab | Content |
|---|---|
| **Extracted Fields** | Every data point the AI pulled from the email: insured name, DOB, address, effective date, product, prior carrier, agent code -- displayed as labelled cards |
| **Coverages** | Each coverage requested, its limit/deductible/value, and a status badge (OK / REVIEW / ACTION) |
| **Drivers / Vehicles** | Driver schedule with MVR status and vehicle details with VIN, use, ownership |
| **Flags + Validation** | Three-tier flags: ACTION (red, must resolve before bind), REVIEW (amber, underwriter attention), INFO (blue, notes and discounts) |
| **GW API Payload** | The complete JSON payload ready to POST to `/pc/rest/policyCenter/v1/submissions` -- copy and post to your GW instance |

---

## Confidence Score

Every parsed email receives a confidence score (0-100%):

- **95-100%** -- Structured submission from agent system. All required fields present. Safe to auto-process.
- **88-94%** -- Well-formatted email. Minor ambiguities. Review flags before bind.
- **75-87%** -- Free-text email from insured. Some fields inferred. Manual review recommended.
- **Below 75%** -- Incomplete or ambiguous. Route to manual queue.

---

## Quick Start (3 minutes)

**Requires Node.js 18+** ([nodejs.org](https://nodejs.org))

```bash
npm install
npm start
# Open http://localhost:3000
```

---

## How to Load on a Website

### Option 1 -- Netlify (Fastest, No Account)

```bash
npm run build
# Drag /build folder to app.netlify.com/drop
# Live URL in 90 seconds
```

### Option 2 -- Vercel (Best for Teams)

```bash
git init && git add . && git commit -m "GW Policy Email Ingestor"
git remote add origin https://github.com/YOUR_ORG/gw-policy-ingestor.git
git push -u origin main

# Go to vercel.com -> Add New Project -> Import -> Deploy
# Auto-deploys on every git push
```

### Option 3 -- Vercel CLI (60 seconds)

```bash
npm install -g vercel && vercel
```

### Option 4 -- Azure Static Web Apps

```bash
npm run build
az staticwebapp create \
  --name gw-policy-ingestor \
  --resource-group your-rg \
  --source https://github.com/YOUR_ORG/gw-policy-ingestor \
  --location "East US" \
  --app-location "/" \
  --output-location "build"
```

### Option 5 -- AWS S3 + CloudFront

```bash
npm run build
aws s3 sync build/ s3://your-bucket --delete
# Configure CloudFront with index.html as default root
```

---

## Production Architecture

```
Email Sources                  AI Processing              GW PolicyCenter
─────────────                  ─────────────              ───────────────
Gmail / Outlook  ──webhook──>  Claude Sonnet     ──API──> PolicyCenter REST
Agent portal     ──forward──>  Field Extractor   ──API──> Create Submission
Broker email     ──ingest──>   GW Entity Mapper  ──API──> PolicyChange
Direct insured   ──parse──>    Validation Engine ──API──> RenewalChange
Internal inbox   ──monitor──>  Flag Generator    
                               Payload Builder    
```

---

## Phase 2 -- Connect to Real Email (Week 1-2)

### Gmail Integration

```javascript
// Using Gmail API with service account
const { google } = require('googleapis');
const gmail = google.gmail({ version: 'v1', auth: oAuth2Client });

// Watch for new policy emails
const watchResponse = await gmail.users.watch({
  userId: 'me',
  requestBody: {
    labelIds: ['INBOX'],
    topicName: 'projects/YOUR_PROJECT/topics/policy-inbox',
  },
});

// When a new email arrives (via Pub/Sub push):
async function processNewEmail(messageId) {
  const msg = await gmail.users.messages.get({ userId: 'me', id: messageId });
  const emailBody = extractBody(msg.data);
  const parsed = await parseWithClaude(emailBody);
  await postToGWPolicyCenter(parsed);
}
```

### Microsoft Outlook / Graph API

```javascript
// Subscribe to new mail events
const subscription = await graphClient.api('/subscriptions').post({
  changeType: 'created',
  notificationUrl: 'https://your-app.com/api/email-webhook',
  resource: 'me/mailFolders/Inbox/messages',
  expirationDateTime: new Date(Date.now() + 3600000).toISOString(),
});
```

---

## Phase 3 -- Connect Claude API (Week 1-2)

Replace the static `PARSED_RESULTS` lookup with a live Claude call:

```javascript
async function parseEmailWithClaude(emailText) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.REACT_APP_ANTHROPIC_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 4000,
      system: `You are a GW AMS PolicyCenter data extraction expert.
               Parse the provided insurance email and extract ALL policy data.
               Return ONLY valid JSON with these keys:
               - confidence (0-100)
               - transactionType (New Business | Endorsement | Renewal Change | Cancellation)
               - product (Personal Auto | HO-3 Homeowners | Commercial Auto | Workers Compensation | etc.)
               - gwAction (describe what GW transaction to create)
               - extractedFields (object: fieldName -> value)
               - drivers (array: name, dob, license, mvr, relationship, status)
               - vehicles (array: desc, vin, use, ownership, status)
               - coverages (array: name, value, status OK|REVIEW|ACTION)
               - flags (array: type ACTION|REVIEW|INFO, msg)
               - gwPayload (object: GW REST API field names -> values)
               
               For gwPayload, use Guidewire PolicyCenter v10 entity field names:
               PolicyPeriod, NamedInsured, PersonalAutoLine, HomeownersLine_HOE,
               HOLocation_HOE, DwellingCov_HOE, Driver, PersonalVehicle, etc.
               
               Flag as ACTION: missing required fields, MVR pending, UW referral needed
               Flag as REVIEW: coverage adequacy concerns, state compliance questions
               Flag as INFO: discounts available, notes for underwriter`,
      messages: [{ role: 'user', content: emailText }],
    }),
  });
  
  const data = await response.json();
  return JSON.parse(data.content[0].text);
}
```

Set your API key:
```bash
# Vercel: Dashboard -> Settings -> Environment Variables
# Name: REACT_APP_ANTHROPIC_KEY
# Value: sk-ant-your-key-here

# Local .env file (never commit):
echo "REACT_APP_ANTHROPIC_KEY=sk-ant-your-key-here" > .env
```

---

## Phase 4 -- Post to GW PolicyCenter REST API (Week 3-4)

```javascript
async function postToGWPolicyCenter(parsedResult) {
  // Step 1: Create submission
  const submission = await fetch(`${GW_PC_URL}/pc/rest/policyCenter/v1/submissions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${gwToken}`,
    },
    body: JSON.stringify({
      productCode: parsedResult.gwPayload['PolicyPeriod.ProductCode'],
      periodStart: parsedResult.gwPayload['PolicyPeriod.PeriodStart'],
      periodEnd:   parsedResult.gwPayload['PolicyPeriod.PeriodEnd'],
      baseState:   parsedResult.gwPayload['PolicyPeriod.BaseState'],
      // ... all extracted fields
    }),
  });
  
  const submissionData = await submission.json();
  const jobNumber = submissionData.jobNumber;
  
  // Step 2: Populate named insured
  await fetch(`${GW_PC_URL}/pc/rest/policyCenter/v1/submissions/${jobNumber}/namedInsured`, {
    method: 'PUT',
    headers: { 'Authorization': `Bearer ${gwToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      firstName: parsedResult.gwPayload['NamedInsured.FirstName'],
      lastName:  parsedResult.gwPayload['NamedInsured.LastName'],
      // ...
    }),
  });
  
  // Step 3: Add coverages, drivers, vehicles...
  // Step 4: Quote and validate
  // Step 5: Return GW submission number to UI
  
  return { jobNumber, status: 'Submitted' };
}
```

---

## Phase 5 -- Full Production Pipeline (Week 5-8)

```
Email arrives in monitored inbox
      |
      v
Gmail/Outlook webhook fires
      |
      v
Lambda / Azure Function receives message
      |
      v
Claude Sonnet parses email (confidence scored)
      |
      v
If confidence > 95% AND no ACTION flags:
  -> Auto-post to GW PolicyCenter REST API
  -> Send confirmation to agent/broker email
  
If confidence 85-95% OR ACTION flags:
  -> Route to PolicyCenter inbox queue
  -> Show in this dashboard for human review
  -> Agent reviews, clicks "Post to GW" button
  
If confidence < 85%:
  -> Flag for manual data entry
  -> Highlight missing fields
  -> Notify supervisor
      |
      v
GW PolicyCenter processes submission
      |
      v
Confirmation email sent to originating agent/broker
```

---

## Project Structure

```
gw-policy-ingestor/
├── src/
│   ├── App.js              <- Full application
│   └── index.js            <- Entry point
├── public/
│   └── index.html
├── sample-policies/        <- 5 example policy emails
│   ├── email_01_PA_Rivera_NewBusiness.txt
│   ├── email_02_HO3_Chen_HighValue.txt
│   ├── email_03_CA_MetroPlumbing_Endorsement.txt
│   ├── email_04_HO3_Nguyen_RenewalChanges.txt
│   └── email_05_WC_BuildRight_NewBusiness.txt
├── package.json
└── README.md               <- This file
```

---

## Deployment Checklist

- [ ] `npm run build` -- no errors
- [ ] All 5 email scenarios parse and display correctly
- [ ] Raw email toggle shows email body text
- [ ] GW API Payload tab shows valid JSON
- [ ] Flags tab shows ACTION/REVIEW/INFO correctly
- [ ] Header counters update as emails are processed
- [ ] "Inbox Monitoring Active" indicator shows green

---

## NTT DATA -- Guidewire AMS Accelerators 2025
