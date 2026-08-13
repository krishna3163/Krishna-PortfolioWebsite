export const personalInfo = {
  name: "Krishna Kumar",
  title: "Software Engineer | Java Backend Developer | AI/ML Enthusiast",
  bioHeadline: "I build scalable backend systems and intelligent applications using Java, Spring Boot, and AI.",
  shortIntro: "Computer Science & Engineering undergraduate (AKTU '27) passionate about clean architecture, microservices, REST API design, and AI integration. Proven track record with 100+ LeetCode problems solved in Java.",
  location: "Lucknow, Uttar Pradesh, India",
  email: "kk3163019@gmail.com",
  phone: "+91 8210763241",
  resumePath: "/KrishnaResume84.pdf",
  github: "https://github.com/krishna3163",
  linkedin: "https://linkedin.com/in/krishna0858",
  leetcode: "https://leetcode.com/u/krishna0858",
  statusBadge: "Available for Software & Backend Internships",
  targetRoles: ["Java Backend Developer Intern", "Software Engineering Intern", "AI / ML Developer Intern"],
};

export const statsData = [
  { label: "LeetCode Problems Solved", value: "100+", subtext: "Java DSA & Algorithms" },
  { label: "Core Projects Built", value: "4+", subtext: "Spring Boot & Android" },
  { label: "Current B.Tech CGPA", value: "7.0+", subtext: "Computer Science & Eng." },
  { label: "Expected Graduation", value: "2027", subtext: "AKTU Lucknow" },
];

export const aboutData = {
  whoIAm: "I am a Computer Science & Engineering student at Ambalika Institute of Management and Technology (AKTU, Lucknow), specializing in Java backend engineering and AI application integration.",
  specialization: "My technical expertise revolves around building production-grade REST APIs, modular microservice architectures, relational database optimization with PostgreSQL, and enhancing user experiences with AI models like Google Gemini.",
  problemSolvingStyle: "I believe strong backend systems start with solid Data Structures & Algorithms, well-thought-out database schemas, clean Object-Oriented Principles, and robust error handling.",
  workEthic: "Self-driven learner who values clean code, structured API testing via Postman, version control with Git/GitHub, and writing maintainable code that scales.",
  careerGoal: "Seeking a Junior Software Developer / Backend Engineer Internship where I can tackle real-world distributed backend challenges and deliver measurable technical impact.",
  pillars: [
    {
      title: "Backend Architecture",
      icon: "Server",
      description: "Designing modular microservices, RESTful APIs, Spring Security authentication, and optimized Spring Data JPA queries."
    },
    {
      title: "AI Integration",
      icon: "Brain",
      description: "Enhancing enterprise application workflows with LLM integration using Google Gemini API for natural language assistance."
    },
    {
      title: "Data Structures & DSA",
      icon: "Code",
      description: "100+ LeetCode problems solved with emphasis on optimal asymptotic complexity, memory management, and clean Java code."
    },
    {
      title: "Relational Databases",
      icon: "Database",
      description: "Schema design, indexing, ACID compliance, and query performance tuning in PostgreSQL and MySQL."
    }
  ]
};

export const skillCategories = [
  {
    name: "Programming Languages",
    id: "languages",
    skills: [
      { name: "Java", level: "Advanced", detail: "Core Java, OOP, Collections, Multithreading, Streams", icon: "Coffee" },
      { name: "Python", level: "Intermediate", detail: "Scripting, AI APIs, Data Processing", icon: "Terminal" },
      { name: "SQL", level: "Intermediate", detail: "Complex Queries, Joins, Indexing, Transactions", icon: "Database" },
      { name: "C", level: "Intermediate", detail: "Memory allocation, Pointers, CS fundamentals", icon: "Code" },
      { name: "JavaScript", level: "Intermediate", detail: "ES6+, DOM Manipulation, Async/Await, Web UI", icon: "FileCode" },
    ]
  },
  {
    name: "Backend Development",
    id: "backend",
    skills: [
      { name: "Spring Boot", level: "Advanced", detail: "Starter modules, REST Controllers, Beans lifecycle", icon: "Server" },
      { name: "Spring Security", level: "Intermediate", detail: "Authentication, Authorization, JWT Tokens, Filters", icon: "Shield" },
      { name: "Spring Data JPA", level: "Advanced", detail: "Entity mappings, Repositories, JPQL, Hibernate", icon: "Layers" },
      { name: "REST APIs", level: "Advanced", detail: "HTTP methods, DTO design, Exception handling, JSON", icon: "Cpu" },
      { name: "Microservices", level: "Intermediate", detail: "Decoupled services, API Gateway concepts, Modular build", icon: "Grid" },
      { name: "Maven", level: "Advanced", detail: "Dependency management, Build lifecycle, POM configuration", icon: "Box" },
    ]
  },
  {
    name: "Databases",
    id: "database",
    skills: [
      { name: "PostgreSQL", level: "Advanced", detail: "Relational Schema, JPA integration, Transactions", icon: "Database" },
      { name: "MySQL", level: "Intermediate", detail: "CRUD, Constraints, Relational Design", icon: "HardDrive" },
    ]
  },
  {
    name: "AI / ML & APIs",
    id: "ai",
    skills: [
      { name: "Google Gemini API", level: "Intermediate", detail: "Prompt engineering, JSON responses, AI consultation", icon: "Sparkles" },
      { name: "Machine Learning", level: "Beginner/Intermediate", detail: "Supervised algorithms, model fundamentals", icon: "Brain" },
      { name: "AI Integration", level: "Intermediate", detail: "Connecting LLM APIs with Spring Boot backend endpoints", icon: "Zap" },
    ]
  },
  {
    name: "Tools & Infrastructure",
    id: "tools",
    skills: [
      { name: "Git & GitHub", level: "Advanced", detail: "Branching, Pull Requests, Commits, Repo Management", icon: "GitBranch" },
      { name: "Postman", level: "Advanced", detail: "API collections, Environment variables, Automated testing", icon: "Send" },
      { name: "Docker", level: "Basic/Intermediate", detail: "Containerization concepts, Dockerfiles", icon: "Package" },
      { name: "IntelliJ IDEA", level: "Advanced", detail: "Primary Java IDE, Debugging, Refactoring", icon: "Monitor" },
      { name: "VS Code", level: "Advanced", detail: "Web UI, Extensions, Scripting", icon: "Laptop" },
    ]
  },
  {
    name: "CS Fundamentals",
    id: "core",
    skills: [
      { name: "Data Structures & Algorithms", level: "Advanced", detail: "Arrays, Trees, Graphs, DP, Recursion, Sorting", icon: "Binary" },
      { name: "Object-Oriented Programming", level: "Advanced", detail: "Encapsulation, Inheritance, Polymorphism, Abstraction", icon: "Compass" },
      { name: "Database Management (DBMS)", level: "Advanced", detail: "Normalization, ER Diagrams, ACID Properties", icon: "Database" },
      { name: "Operating Systems", level: "Intermediate", detail: "Process Management, Threading, Memory Allocation", icon: "Cpu" },
      { name: "Computer Networks", level: "Intermediate", detail: "TCP/IP, HTTP/HTTPS, Sockets, OSI Model", icon: "Globe" },
    ]
  }
];

export const projectsData = [
  {
    id: "hospital-ai",
    title: "AI Healthcare & Hospital Management System",
    category: "Spring Boot Microservices & AI",
    badge: "Featured Flagship",
    shortDesc: "A modular Java Spring Boot microservice application featuring doctor discovery, location/gender search filtering, appointment queue booking, and Google Gemini AI assistance.",
    problemSolved: "Traditional hospital booking platforms lack automated preliminary triage and intelligent query handling. This system bridges doctor discovery with an AI advisory engine to guide patients before booking.",
    solution: "Built a modular microservices backend with Spring Boot 3 & PostgreSQL. Integrated Google Gemini API via Spring RestTemplate to deliver real-time symptom analysis and patient triage guidance before appointment confirmation.",
    technologies: ["Java", "Spring Boot", "Microservices", "Spring Data JPA", "PostgreSQL", "Spring Security", "Google Gemini API", "Maven", "Postman"],
    keyFeatures: [
      "Doctor Discovery & Search: Search doctors by medical specialization, location, and gender filtering.",
      "Appointment & Queue Booking: Complete REST lifecycle for booking, updating, and cancelling appointments.",
      "Gemini AI Assistant: Integrated Google Gemini API for intelligent medical query assistance and symptom guidance.",
      "Security & Authentication: Secure API endpoints with request validation and user authentication.",
      "Microservices Architecture: Modular backend components organized for scalability and independent deployment.",
      "PostgreSQL Integration: Relational database mapping using Spring Data JPA entities and custom repository methods."
    ],
    challenges: [
      "Handling asynchronous AI latency when streaming response tokens to the frontend while keeping REST controller response times low.",
      "Designing complex database queries in Spring Data JPA for multi-parameter doctor filtering across locations and medical specialties."
    ],
    whatILearned: [
      "Mastered REST client integration with Google Gemini LLM APIs in Spring Boot.",
      "Learned microservice domain isolation, entity relationship mapping, and database transaction boundaries using @Transactional."
    ],
    architecture: {
      type: "Microservices Architecture",
      components: [
        "User & Auth Service (Spring Security)",
        "Doctor & Search Service (Spring Data JPA + PostgreSQL)",
        "Appointment & Queue Engine (Rest Controller API)",
        "AI Consultation Service (Gemini API Integration)"
      ],
      flow: "Client / Postman → API Gateway / Security Filter → Doctor/Appointment Services → PostgreSQL DB / Gemini AI API"
    },
    endpointsPreview: [
      { method: "GET", path: "/api/v1/doctors?specialty=cardiology&gender=female", desc: "Filter doctors by specialization & gender" },
      { method: "POST", path: "/api/v1/appointments/book", desc: "Create appointment record with queue ticket" },
      { method: "POST", path: "/api/v1/ai/triage-consult", desc: "Submit health queries to Gemini AI engine" }
    ],
    github: "https://github.com/krishna3163",
    liveDemo: null,
    imageBg: "linear-gradient(135deg, #065f46 0%, #0f766e 100%)"
  },
  {
    id: "focus-pet",
    title: "Focus Pet – Productivity Android App",
    category: "Android Development",
    badge: "Android & Mobile",
    shortDesc: "An Android productivity application built with Java based on the Pomodoro technique, featuring custom focus timers, notification reminders, distraction blocking, and customizable light/dark themes.",
    problemSolved: "Helps students and developers stay in the flow state by gamifying focus sessions and blocking intrusive smartphone notifications during work intervals.",
    solution: "Designed a clean Android MVC app with a background timer service, custom BroadcastReceivers for alarm triggers, and SharedPreferences for persistent user theme options.",
    technologies: ["Java", "Android SDK", "Google APIs", "Git", "GitHub", "XML UI Layouts"],
    keyFeatures: [
      "Pomodoro Focus Engine: Customizable work and break interval timers with acoustic notifications.",
      "Distraction Blocker: Background service logic to reduce app notifications during focus mode.",
      "Google APIs Integration: Utilizes Google services to enhance application utility and device sync.",
      "Custom UI Themes: Seamless toggle between Dark and Light mode tailored for night coding sessions.",
      "Version Control: Built with clean Git history and modular activity architecture."
    ],
    challenges: [
      "Managing Android Background Service lifecycles across modern Android OS battery optimization rules.",
      "Preventing timer thread desynchronization during device screen lock."
    ],
    whatILearned: [
      "Deep understanding of Android Activity lifecycles, Intent Services, and BroadcastReceivers.",
      "Practical experience in mobile UX, SharedPreferences persistence, and XML UI styling."
    ],
    architecture: {
      type: "Android MVC / Service Architecture",
      components: [
        "FocusTimer Activity & Service",
        "NotificationManager & Distraction Interceptor",
        "Theme Preference Manager (SharedPreferences)",
        "Google API Client Wrapper"
      ],
      flow: "User Interface → Focus Service → System Alarm Manager / Notification Interceptor"
    },
    endpointsPreview: [
      { method: "Intent", path: "StartFocusSession(durationMinutes)", desc: "Triggers countdown service and locks focus mode" },
      { method: "Broadcast", path: "OnPomodoroComplete()", desc: "Sends alert sound and records session stats" }
    ],
    github: "https://github.com/krishna3163",
    liveDemo: null,
    imageBg: "linear-gradient(135deg, #4338ca 0%, #3b82f6 100%)"
  },
  {
    id: "student-mgmt",
    title: "Student Management System & REST API Suite",
    category: "Java & Spring Boot Backend",
    badge: "Enterprise Backend",
    shortDesc: "A complete Spring Boot REST API application managing student records, course enrollments, grade distributions, and administrative roles with PostgreSQL and Spring Security.",
    problemSolved: "Streamlines academic record management with secure role-based access control (Admin vs Student), input validation, and full CRUD REST endpoints.",
    solution: "Engineered a 3-tier Spring Boot architecture using `@RestController`, `@Service`, and `@Repository` with Spring Security JWT authentication and RFC-7807 global exception handling.",
    technologies: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "PostgreSQL", "MySQL", "Postman", "Maven"],
    keyFeatures: [
      "Full CRUD Operations: Complete endpoints to create, read, update, and delete student & course records.",
      "Spring Security Protection: Role-based authorization for administrative vs student actions.",
      "Database Mapping: Relational tables with foreign key constraints, one-to-many grade relations in PostgreSQL.",
      "Exception Handling: Custom `@ControllerAdvice` returning clean RFC-7807 error payloads.",
      "Postman Collection: Comprehensive test suite for endpoint validation and automated regression testing."
    ],
    challenges: [
      "Constructing flexible Spring Security authorization rules without breaking legacy endpoints.",
      "Preventing N+1 database queries when fetching student enrollment lists with nested courses."
    ],
    whatILearned: [
      "Advanced usage of Spring Security 6 stateless security filter chains.",
      "Optimizing Hibernate/JPA fetch strategies and writing custom JPQL join queries."
    ],
    architecture: {
      type: "Layered Spring Architecture",
      components: [
        "Controller Layer (@RestController)",
        "Service Layer (@Service business logic)",
        "Repository Layer (Spring Data JPA Repositories)",
        "Security Layer (Spring Security Web Filter Chain)"
      ],
      flow: "HTTP Request → Security Filter → REST Controller → Service Logic → JPA Repository → Database"
    },
    endpointsPreview: [
      { method: "GET", path: "/api/v1/students/{id}", desc: "Fetch complete student transcript and course list" },
      { method: "POST", path: "/api/v1/students/enroll", desc: "Enroll student into specific course with prerequisite validation" },
      { method: "PUT", path: "/api/v1/students/{id}/grades", desc: "Update student GPA / course evaluation (Admin restricted)" }
    ],
    github: "https://github.com/krishna3163",
    liveDemo: null,
    imageBg: "linear-gradient(135deg, #b45309 0%, #d97706 100%)"
  },
  {
    id: "dsa-suite",
    title: "DSA & Problem Solving Suite (100+ LeetCode)",
    category: "Algorithms & Competitive Programming",
    badge: "100+ Solved",
    shortDesc: "A repository of 100+ clean Java implementations of core Data Structures & Algorithms, complete with complexity analysis and edge-case handling.",
    problemSolved: "Demonstrates practical algorithmic thinking, memory management, and time/space optimization required for high-performance software systems.",
    solution: "Curated 100+ Java algorithm solutions grouped by key patterns (Sliding Window, Two Pointers, DFS/BFS, Dynamic Programming) with Big-O comments and unit test verification.",
    technologies: ["Java 17", "Data Structures", "Algorithms", "LeetCode", "JUnit Testing"],
    keyFeatures: [
      "100+ Verified Solutions: Solved on LeetCode using pure Java.",
      "Topic Coverage: Arrays, Strings, Linked Lists, Stacks, Queues, Binary Trees, Graph Traversal (BFS/DFS), Dynamic Programming, and Recursion.",
      "Complexity Documentation: Every solution includes asymptotic Big-O time and space complexity notes.",
      "Clean Code Standards: Follows standard Java naming conventions and modular method breakdown."
    ],
    challenges: [
      "Optimizing exponential recursive DP solutions down to linear time using memoization and bottom-up tabulation.",
      "Memory tuning for graph traversal algorithms on large input datasets."
    ],
    whatILearned: [
      "Developed deep intuition for asymptotic complexity trade-offs.",
      "Gained fluency in clean, bug-free Java code implementation under time constraints."
    ],
    architecture: {
      type: "Algorithmic Repository",
      components: [
        "Data Structure Wrappers",
        "Algorithmic Pattern Solvers (Sliding Window, Two Pointers, DP)",
        "Unit Test Cases"
      ],
      flow: "Input Problem → Mathematical Abstraction → Optimal Java Algorithm → Clean Time/Space Output"
    },
    endpointsPreview: [
      { method: "Java", path: "DynamicProgramming.coinChange(coins, amount)", desc: "O(n*amount) time, O(amount) space bottom-up DP" },
      { method: "Java", path: "GraphAlgorithms.findOrder(numCourses, prerequisites)", desc: "Kahn's Topological Sort algorithm in O(V+E)" }
    ],
    github: "https://github.com/krishna3163",
    liveDemo: "https://leetcode.com/u/krishna0858",
    imageBg: "linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%)"
  }
];

export const experienceData = [
  {
    role: "Java Backend & Microservices Developer",
    organization: "Independent Technical Projects",
    period: "2024 – Present",
    type: "Project & Practical Experience",
    location: "Lucknow, Uttar Pradesh",
    bullets: [
      "Architected and deployed full-stack microservices backends using Java 17, Spring Boot, and PostgreSQL.",
      "Designed secure REST APIs implementing Spring Security, request validation, and JSON DTO mappings.",
      "Integrated Google Gemini API to introduce AI-driven automated assistance inside backend applications.",
      "Performed API testing and documentation using Postman collections and Maven build management."
    ]
  },
  {
    role: "Android Application Developer",
    organization: "Focus Pet App Project",
    period: "2024",
    type: "Mobile Development Project",
    location: "Lucknow, Uttar Pradesh",
    bullets: [
      "Engineered an Android productivity app utilizing Java and the Android SDK based on the Pomodoro technique.",
      "Implemented background distraction blocking algorithms and focus timer notification triggers.",
      "Designed dynamic dark and light UI themes with customizable user preferences.",
      "Managed source code and feature branching using Git and GitHub."
    ]
  },
  {
    role: "Competitive Programming & Problem Solving",
    organization: "LeetCode & Online Platforms",
    period: "2023 – Present",
    type: "Algorithmic Practice",
    location: "Self-Paced",
    bullets: [
      "Solved 100+ algorithmic challenges in Java focused on Data Structures & Algorithms.",
      "Mastered key patterns in Arrays, Dynamic Programming, Binary Trees, Linked Lists, and Graph Algorithms.",
      "Analyzed time and space complexity to write memory-efficient and optimal code."
    ]
  }
];

export const educationData = {
  degree: "B.Tech in Computer Science & Engineering",
  institution: "Ambalika Institute of Management and Technology",
  university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
  location: "Lucknow, Uttar Pradesh, India",
  graduation: "Expected Graduation: 2027",
  cgpa: "7.0+",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems (DBMS)",
    "Object-Oriented Programming (OOP)",
    "Web Technology",
    "Machine Learning",
    "Data Analytics",
    "Operating Systems",
    "Computer Networks"
  ]
};

export const achievementsData = [
  {
    title: "100+ Solved LeetCode Problems",
    description: "Consistent problem solving in Java covering Arrays, Dynamic Programming, Trees, Graphs, and Hash Tables.",
    icon: "Award"
  },
  {
    title: "AI & Gemini API Integration",
    description: "Successfully integrated Google Gemini LLM REST endpoints into a Java Spring Boot backend for intelligent query assistance.",
    icon: "Sparkles"
  },
  {
    title: "Microservice Architecture Implementation",
    description: "Built modular microservice backend for Hospital Queue & Appointment System with PostgreSQL & Spring Security.",
    icon: "Server"
  },
  {
    title: "Core CS & Academic Performance",
    description: "Maintained 7+ CGPA in B.Tech Computer Science & Engineering at Ambalika Institute (AKTU).",
    icon: "BookOpen"
  }
];

export const articlesData = [
  {
    id: "spring-boot-architecture",
    title: "Architecting Scalable Microservices with Spring Boot & PostgreSQL",
    readTime: "4 min read",
    tag: "Spring Boot",
    summary: "A practical guide to structuring Spring Boot applications into clean controller, service, and repository layers using Spring Data JPA.",
    content: `
### Why Layered Architecture Matters in Java Enterprise Applications

When building enterprise applications, maintaining a clear separation of concerns is vital. In Spring Boot, we enforce this with a 3-tier architecture:

1. **Controller Layer (\`@RestController\`)**: Responsible purely for HTTP routing, request parsing, input validation, and returning response entity DTOs.
2. **Service Layer (\`@Service\`)**: Contains core domain business rules, transaction boundaries (\`@Transactional\`), and integrations with third-party APIs (such as Gemini API).
3. **Repository Layer (\`@Repository\`)**: Interfaces with PostgreSQL via Spring Data JPA interfaces, providing zero-boilerplate CRUD and custom JPQL queries.

\`\`\`java
@RestController
@RequestMapping("/api/v1/doctors")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @GetMapping
    public ResponseEntity<List<DoctorDTO>> getDoctors(
            @RequestParam(required = false) String specialty,
            @RequestParam(required = false) String gender) {
        return ResponseEntity.ok(doctorService.findDoctors(specialty, gender));
    }
}
\`\`\`

By avoiding database code inside Controllers and keeping business logic out of Entities, your backend stays testable and maintainable as team size grows.
    `
  },
  {
    id: "spring-security-jwt",
    title: "Securing REST APIs with Spring Security & Role-Based Access Control",
    readTime: "5 min read",
    tag: "Security",
    summary: "How to configure Spring Security filter chains to protect backend endpoints with JWT authentication and role-based permissions.",
    content: `
### Securing Microservices in Spring Security 6

Security is non-negotiable for enterprise backend applications. Spring Security 6 replaces older configuration adapters with a lambda-based \`SecurityFilterChain\` bean.

Key steps to securing a Spring Boot application:

1. **Disable Unnecessary Sessions**: Set session creation policy to \`SessionCreationPolicy.STATELESS\`.
2. **Filter Order**: Insert custom \`JwtAuthenticationFilter\` before \`UsernamePasswordAuthenticationFilter\`.
3. **Authorization Rules**: Express explicit permission rules for public vs protected routes.

\`\`\`java
@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    return http
        .csrf(AbstractHttpConfigurer::disable)
        .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/v1/auth/**", "/public/**").permitAll()
            .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
            .anyRequest().authenticated()
        )
        .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class)
        .build();
}
\`\`\`

This pattern ensures every incoming HTTP request carries a verified cryptographic JWT payload before hitting business controllers.
    `
  },
  {
    id: "gemini-ai-java",
    title: "Integrating Google Gemini AI into Java Backend Services",
    readTime: "4 min read",
    tag: "AI & Java",
    summary: "Leveraging RestTemplate and HTTP JSON clients in Spring Boot to invoke Google Gemini models for real-time natural language triage.",
    content: `
### Bridging LLMs with Enterprise Java Applications

AI integration is no longer restricted to Python applications. Java Spring Boot backends can easily orchestrate AI workflows using REST client abstractions.

In our Hospital Management System, patients describe their symptoms in plain English, and our \`GeminiTriageService\` calls Google's API to extract preliminary guidance:

\`\`\`java
@Service
public class GeminiTriageService {

    @Value("\${google.gemini.api.key}")
    private String apiKey;

    public String generateHealthAdvice(String symptomQuery) {
        String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=" + apiKey;
        
        // Construct structured JSON payload and execute HTTP POST
        // Returns parsed response for patient assistance
        return restTemplate.postForObject(url, createPayload(symptomQuery), String.class);
    }
}
\`\`\`

Using Spring Boot's dependency injection and configuration properties makes swapping or updating AI model endpoints effortless.
    `
  },
  {
    id: "dsa-patterns-java",
    title: "Top 5 Data Structure Patterns for Solving 100+ LeetCode Problems",
    readTime: "6 min read",
    tag: "DSA & Java",
    summary: "Key algorithmic patterns in Java—Two Pointers, Sliding Window, Fast & Slow Pointers, BFS/DFS, and Bottom-Up DP.",
    content: `
### Mastering Algorithmic Problem Solving in Java

Solving 100+ problems on LeetCode taught me that competitive programming is about pattern recognition rather than memorizing solutions.

Here are the 5 patterns that unlock 80% of backend interview questions:

1. **Two Pointers & Sliding Window**: Essential for array subsegment problems (e.g., finding longest substring without repeating characters).
2. **Fast & Slow Pointers (Floyd's Cycle Detection)**: Instant O(1) space detection for linked list cycles.
3. **Breadth-First Search (BFS) & Depth-First Search (DFS)**: Navigating trees and graph dependencies (e.g., course schedule prerequisites).
4. **HashMap / HashSet Lookup**: Converting O(N²) nested loops into O(N) linear time operations.
5. **Bottom-Up Dynamic Programming**: Tabulation arrays for state transitions instead of stack-heavy recursion.

Focusing on writing clean Java code with explicit variable names and step-by-step complexity analysis ensures your solutions are production-ready.
    `
  }
];
