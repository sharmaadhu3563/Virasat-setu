from typing import Dict, Any

class FaceVerificationService:
    @staticmethod
    def verify_faces(ocr_data: Dict[str, Any], document_image_base64: str, live_image_base64: str) -> Dict[str, Any]:
        """
        Simulates face match scoring between passport portrait and live feed capture.
        Returns confidence score and status.
        """
        last_name = ocr_data.get("last_name", "").upper()
        
        # Default match score
        score = 96.4
        status = "MATCH"
        
        if "MISMATCH" in last_name:
            score = 42.1
            status = "MISMATCH"
        elif "MULTIFAILS" in last_name:
            score = 15.8
            status = "MISMATCH"
            
        return {
            "face_match_score": score,
            "verification_status": status,
            "details": {
                "algorithm_version": "DeepBorderFace-v2.1",
                "facial_keypoints_matched": 128 if score > 70 else 45,
                "confidence_interval": "95%" if score > 70 else "40%"
            }
        }
