import csv
import io
from typing import List, Dict, Any
from app.models import Screening

class ReportService:
    @staticmethod
    def generate_csv_report(screenings: List[Screening]) -> str:
        """
        Generates a CSV report summarizing the screening items.
        """
        output = io.StringIO()
        writer = csv.writer(output)
        
        # Header
        writer.writerow([
            "Screening ID", "Timestamp", "Document Type", "Document Number", 
            "Holder Name", "Nationality", "Expiry Date", "Risk Score", 
            "Risk Level", "Biometric Score", "Status", "Reviewed By"
        ])
        
        # Rows
        for s in screenings:
            holder_name = f"{s.first_name} {s.last_name}"
            # Mask document number for safety in exports
            doc_num_masked = s.document_number[:3] + "******" if s.document_number else ""
            writer.writerow([
                s.id,
                s.created_at.strftime("%Y-%m-%d %H:%M:%S") if s.created_at else "",
                s.document_type,
                doc_num_masked,
                holder_name,
                s.nationality,
                s.expiry_date,
                s.risk_score,
                s.risk_level,
                s.face_match_score,
                s.status,
                s.reviewed_by or "N/A"
            ])
            
        return output.getvalue()

    @staticmethod
    def generate_json_report(screenings: List[Screening]) -> List[Dict[str, Any]]:
        """
        Generates a JSON summary report.
        """
        report_data = []
        for s in screenings:
            report_data.append({
                "screening_id": s.id,
                "created_at": s.created_at.isoformat() if s.created_at else None,
                "document_type": s.document_type,
                "holder_name": f"{s.first_name} {s.last_name}",
                "nationality": s.nationality,
                "risk_score": s.risk_score,
                "risk_level": s.risk_level,
                "status": s.status,
                "flags": {
                    "expired": s.expired,
                    "mrz_valid": s.mrz_valid,
                    "db_watchlist_match": s.db_watchlist_match,
                    "db_interpol_match": s.db_interpol_match,
                    "db_stolen_match": s.db_stolen_match,
                    "tampering_score": s.tampering_score,
                    "face_match_score": s.face_match_score
                }
            })
        return report_data
