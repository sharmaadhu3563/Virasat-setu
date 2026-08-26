from typing import Dict, Any

class RiskScoringService:
    @staticmethod
    def calculate_risk(
        validation_results: Dict[str, Any],
        tampering_results: Dict[str, Any],
        face_results: Dict[str, Any],
        db_results: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Combines all analysis indicators into a final risk score (0-100) and risk level.
        Determines the workflow status (CLEARED vs PENDING_REVIEW).
        """
        score = 0.0
        reasons = []
        
        # 1. Database watchlists (highest risk weight)
        if db_results.get("db_watchlist_match") or db_results.get("db_interpol_match"):
            score = 100.0
            reasons.append("Subject flagged on international/national security watchlists")
        elif db_results.get("db_stolen_match"):
            score = 90.0
            reasons.append("Document flagged in Lost/Stolen database")
            
        # 2. Tampering detection
        tamper_score = tampering_results.get("tampering_score", 0.0)
        if tamper_score > 0:
            score = max(score, tamper_score)
            reasons.append(f"Visual document tampering detected (Score: {tamper_score})")
            
        # 3. Face Match
        face_score = face_results.get("face_match_score", 100.0)
        if face_score < 75.0:
            face_risk = (100.0 - face_score)
            score = max(score, face_risk)
            reasons.append(f"Low biometric face match confidence ({face_score}%)")
            
        # 4. Expiry & Validation
        if validation_results.get("expired"):
            score = max(score, 65.0)
            reasons.append("Document has expired")
        if not validation_results.get("mrz_valid"):
            score = max(score, 55.0)
            reasons.append("Machine Readable Zone (MRZ) checksum validation failed")
            
        # Default low risk score if everything passes
        if score == 0.0:
            score = 8.5  # base line scan risk
            
        # Determine risk level
        if score >= 70.0:
            risk_level = "HIGH"
            status = "PENDING_REVIEW"
        elif score >= 40.0:
            risk_level = "MEDIUM"
            status = "PENDING_REVIEW"
        else:
            risk_level = "LOW"
            status = "CLEARED"  # Auto-cleared for border entry
            
        return {
            "risk_score": round(score, 1),
            "risk_level": risk_level,
            "status": status,
            "reasons": reasons
        }
