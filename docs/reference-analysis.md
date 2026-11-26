# Flexio reference analysis

The backend starts in backend/index.js and groups database configuration, controllers, middlewares, models and routes by responsibility. Named ES module router exports are mounted under /api. The signin controller validates with Zod safeParse, compares a bcrypt password hash and sets a three-day HttpOnly token cookie. The middleware reads req.cookies.token and attaches the verified claims to req.user.

The frontend groups pages, components, context and services under frontend/src. AuthContext restores the session through getUserProfile, tracks loading and user state, and refreshes the profile after login. The API service centralizes credentialed Axios requests. Layout and Navbar are shared components.

EduVault will preserve these interfaces while adding repository and service layers for payment processing. Its startup must await database connectivity, and invalid cookies must produce a 401 response.

The Architecture Design, both Inspection Record copies, Test Design Record and original seven-entity ER diagram were subsequently located. See docs/inspection-map.md and docs/implementation-decisions.md for reconciliation. The standalone Requirements Specification remains unavailable.
