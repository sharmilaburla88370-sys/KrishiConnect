from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import Optional

app = FastAPI(title="KrishiConnect AI Advisor", version="1.0.0",
              description="Student-demo crop advice API. Outputs are indicative, not live forecasts.")

class AdvisorRequest(BaseModel):
    crop: str = "paddy"
    current_price: float = Field(default=2380, gt=0)
    location: Optional[str] = "Andhra Pradesh"

@app.get("/health")
def health():
    return {"status": "UP", "service": "KrishiConnect AI Advisor"}

@app.post("/advisor")
def advisor(req: AdvisorRequest):
    crop = req.crop.strip().lower()
    if any(word in crop for word in ["chilli", "chili", "mirchi"]):
        recommendation = "Compare offers carefully and consider selling in smaller lots if buyers offer different rates."
        reason = "Spice prices can vary by quality, moisture and market demand."
        confidence = "low"
    elif any(word in crop for word in ["tomato", "vegetable"]):
        recommendation = "Prioritise a confirmed buyer and quick transport to reduce spoilage risk."
        reason = "Perishable crops can lose value during delays."
        confidence = "low"
    else:
        recommendation = "Collect at least three buyer quotes, calculate transport costs, and consider selling a portion now while keeping the rest for a later review."
        reason = "Comparing net returns is more useful than looking at the headline price alone."
        confidence = "low"
    return {
        "crop": req.crop, "location": req.location, "reference_price": req.current_price,
        "recommendation": recommendation, "reason": reason, "confidence": confidence,
        "disclaimer": "Rule-based student demo advice. Not a trained AI model or a guaranteed price forecast. Verify current local market rates."
    }
