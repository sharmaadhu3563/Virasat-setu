from typing import Dict, Any

class TamperingDetectionService:
    @staticmethod
    def inspect_document(ocr_data: Dict[str, Any], document_image_base64: str) -> Dict[str, Any]:
        """
        Simulates forensic analysis of document image to detect physical or digital alterations.
        Checks font alignment, paper texture anomalies, metadata discrepancies, and photo overlays.
        """
        last_name = ocr_data.get("last_name", "").upper()
        
        # Default indicators (showing 0 tampering detected)
        font_inconsistency = 0.0
        photo_overlay_detected = False
        uv_fluorescence_discrepancy = False
        hologram_tampered = False
        tampering_score = 0.0
        
        if "TAMPERED" in last_name:
            font_inconsistency = 75.0
            photo_overlay_detected = True
            hologram_tampered = True
            tampering_score = 80.0
        elif "MULTIFAILS" in last_name:
            font_inconsistency = 90.0
            photo_overlay_detected = True
            uv_fluorescence_discrepancy = True
            hologram_tampered = True
            tampering_score = 95.0
            
        return {
            "tampering_score": tampering_score,
            "font_inconsistency_pct": font_inconsistency,
            "photo_overlay_detected": photo_overlay_detected,
            "uv_fluorescence_discrepancy": uv_fluorescence_discrepancy,
            "hologram_tampered": hologram_tampered,
            "details": {
                "font_check": "FAILED (Inconsistent typography in name field)" if font_inconsistency > 50 else "PASSED",
                "photo_overlay_check": "WARNING (Overlay edges detected around portrait)" if photo_overlay_detected else "PASSED",
                "uv_pattern_check": "FAILED (UV fluorescent elements altered)" if uv_fluorescence_discrepancy else "PASSED",
                "hologram_check": "FAILED (Diffractive optical elements damaged)" if hologram_tampered else "PASSED"
            }
        }
