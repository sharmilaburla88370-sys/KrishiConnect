# KrishiConnect architecture

```text
Browser (React + Vite)
       | REST
       v
Java Spring Boot API ---- PostgreSQL
       |
       | REST (advisor)
       v
Python FastAPI advisor

Docker Compose runs the four application services locally.
Jenkinsfile demonstrates test/build automation.
Kubernetes files are starter deployment examples.
```

## Main data flow
1. Farmer adds a crop listing in React.
2. React sends JSON to `POST /api/listings`.
3. Spring Boot validates and stores it in PostgreSQL through Spring Data JPA.
4. Marketplace loads listings from `GET /api/listings`.
5. Buyer offers are stored through `/api/offers`; farmer can update offer status.
6. AI Advisor calls FastAPI `/advisor` and displays an explicitly indicative response.

## Feature map
| Feature area | Student implementation |
|---|---|
| Crop marketplace | Listing create, browse, search and category filter |
| Reverse auction | Offer creation/status API and farmer accept/reject interface |
| Smart matching | Marketplace search/filter foundation; scoring can be extended |
| Pre-harvest | Harvest date field on crop listing |
| Shared transport | Transport information cards and demo action |
| Quality grading | Variety/grade text field; image analysis is not enabled |
| Profit maximizer | Interactive net-profit calculator and API |
| Voice assistant | Not enabled in this starter |
| Demand heatmap | Location fields; map integration is a future extension |
| Crop rescue | Surplus crop listing entry point |
| Digital ledger | Offer status foundation; payment ledger/receipts are future extension |
| Farmer community | Community starter page/action |

## Important boundaries
No live market API is connected. Sample prices are illustrative. AI service is rule-based sample logic, not machine learning. The UI role selector is for demonstrating the four workspaces and is not authentication. Add proper authentication, authorization, upload storage, audit trails, payment provider and operational security before any real deployment.
