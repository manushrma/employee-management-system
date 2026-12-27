\# Employee Management System (MERN)



A full-stack Employee Management System with JWT authentication, Role-Based Access Control (Admin, HR, Employee), and complete employee CRUD operations.



\## 🚀 Tech Stack

\- \*\*Backend:\*\* Node.js, Express.js, MongoDB (Mongoose), JWT, bcryptjs, Joi, Helmet, CORS, Morgan

\- \*\*Frontend:\*\* React (Vite), React Router DOM, Axios, CSS (Custom Enterprise UI)



\## ✨ Features

\- JWT Authentication \& Password Hashing (bcrypt)

\- Role-Based Access Control: `admin`, `hr`, `employee`

\- Employee CRUD with input validation (Joi)

\- Search/Filter by department \& Pagination

\- Protected routes on frontend \& backend

\- Employee self-profile view (`/api/employees/me`)

\- Centralized error handling \& security headers (Helmet, CORS)

\- Axios interceptors for automatic token attachment



\## 🔗 API Endpoints



| Method | Endpoint | Access |

|--------|----------|--------|

| POST | `/api/auth/register` | Public |

| POST | `/api/auth/login` | Public |

| GET | `/api/auth/me` | Authenticated |

| POST | `/api/employees` | Admin, HR |

| GET | `/api/employees` | Admin, HR |

| GET | `/api/employees/me` | All roles |

| GET | `/api/employees/:id` | Admin, HR |

| PUT | `/api/employees/:id` | Admin, HR |

| DELETE | `/api/employees/:id` | Admin |



\## ⚙️ Setup Instructions



1\. Clone the repository:

&#x20;  ```bash

&#x20;  git clone https://github.com/manushrma/employee-management-system.git

