# Security Specification & Test Matrix

## 1. Data Invariants
- `courses`: Can be read by any authenticated user; created/modified by trainers and admins.
- `users`: Profile documents can be read by authenticated users for team coordination; user can only update their own profile; `role` changes require elevated privileges.
- `enrollments`: A user can create and update their own enrollment records; managers can view enrollments of their direct reports.
- `certificates`: Created by the system/assessment verification service; immutable once issued.
- `assessments`: Submissions require authenticated user ID matching `userId`; scores and pass status must be non-negative.
- `user_skills`: Evaluated metrics linked to user and skill; can be updated upon course completions.
- `notifications`: User can only read and update their own notifications.
- `activities`: Audit logs are append-only.

## 2. The "Dirty Dozen" Threat Payloads
1. **Unauthenticated Read**: Attempting to read `/courses` without credentials.
2. **Spoofed User Creation**: User A writing to `/users/user-B`.
3. **Role Escalation Attack**: Employee attempting to write `role: "admin"` on profile update.
4. **Certificate Forgery**: User creating arbitrary certificates directly with perfect scores.
5. **Enrollment Progress Injection**: Setting progress to 100% without valid module completion.
6. **Notification Snooping**: User reading notifications belonging to another employee.
7. **Junk ID Poisoning**: Document ID exceeding 128 characters or containing path traversal characters.
8. **Denial-of-Wallet Payload**: Injecting unbounded payload (>500KB text) into description.
9. **Assessment Grade Tampering**: Overwriting a failed assessment score with 100%.
10. **Activity Log Deletion**: Attempting to delete historical audit activity records.
11. **Orphaned Enrollment**: Creating enrollment for non-existent course ID.
12. **Immutable Timestamp Mutation**: Altering original `createdAt` or `enrolledAt` date on update.
