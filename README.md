# Philadelphia Campus — Student Portal (تطبيق الطلبة)

Standalone GitHub-ready repository for the **Student** side of Philadelphia Campus.

## Student Privileges Inside This App
- **Student Registration (`/register`)**: Create a student account with portrait photo, date of birth (born 2012 or earlier), major/specialty, and country. Automatically generates an official **Student ID Code (`PC-2026-XXXXX`)** and printable **Student ID Card**.
- **Student Sign In (`/login`)**: Strictly restricted to `role = 'student'` accounts (directors/teachers cannot sign in here).
- **Specialty-Isolated Discussions (`/`, `/post/new`, `/post/<id>`)**: Read, publish, like, and reply to discussions strictly within the student's registered specialty.
- **Student Profile (`/profile/<id>`, `/profile/edit`)**: View classmate profiles in the same specialty and edit personal bio/country/name (cannot modify administrative records or grades).
- **Official Student ID Card (`/student-card`)**: Printable CR80 front & back ID card with Code-39 barcode and QR code.
- **Academic Grades Transcript (`/transcript/<id>`)**: Read-only view of official GPA, course credits, and teacher-submitted exam marks.
- **REST API & CLI Client (`client.py`)**: Programmatic client access via `/api/...`.

> **Note:** Administrative controls (Director) and exam grading (Teachers) are separated into their own repositories (`director_app` and `teacher_app`). Administrators and teachers do not have Student ID cards.

## Quick Start
```bash
pip install -r requirements.txt
python server.py
```
Default local port: `5000` (override with `PORT` environment variable).
To connect to a shared database across portals, set `DATABASE_URL` (PostgreSQL) or `CAMPUS_DB_PATH` (SQLite).
