/* ==========================================================================
   INTERACTIVE APPLICATION LOGIC FOR JIBAN KUMAR SWAIN PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. SPA CLIENT-SIDE HASH ROUTER
  const navLinks = document.querySelectorAll('.nav-link, .drawer-link');
  const pageViews = document.querySelectorAll('.page-view');
  
  function handleRoute() {
    let hash = window.location.hash || '#/home';
    let targetPage = hash.replace('#/', '');

    // Default to home if route unknown
    if (!document.getElementById(`page-${targetPage}`)) {
      targetPage = 'home';
    }

    // Toggle active class on pages
    pageViews.forEach(view => {
      if (view.id === `page-${targetPage}`) {
        view.classList.add('active');
      } else {
        view.classList.remove('active');
      }
    });

    // Toggle active link in Navbar
    navLinks.forEach(link => {
      const linkPage = link.getAttribute('data-page');
      if (linkPage === targetPage) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Scroll to top of app
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Close mobile drawer if open
    closeMobileDrawer();
  }

  window.addEventListener('hashchange', handleRoute);
  handleRoute(); // Run on initial load

  // 2. MOBILE DRAWER TOGGLE
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');

  function openMobileDrawer() {
    mobileDrawer.classList.add('open');
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove('open');
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openMobileDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeMobileDrawer);

  // 3. INTERACTIVE DEVOPS TERMINAL SIMULATOR
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const quickCmdBtns = document.querySelectorAll('.tbtn');

  const commandResponses = {
    'help': `
      <div class="t-line t-out"><span class="cmd-keyword">AVAILABLE COMMANDS:</span></div>
      <div class="t-line t-out">• <span class="t-cyan">skills</span> - Print technical stack &amp; tools summary</div>
      <div class="t-line t-out">• <span class="t-cyan">kubectl get pods</span> - View active Kubernetes pod statuses</div>
      <div class="t-line t-out">• <span class="t-cyan">aws status</span> - Check AWS cloud infrastructure health</div>
      <div class="t-line t-out">• <span class="t-cyan">cat resume</span> - View Jiban's career credentials</div>
      <div class="t-line t-out">• <span class="t-cyan">contact</span> - Display email &amp; phone contacts</div>
      <div class="t-line t-out">• <span class="t-cyan">clear</span> - Clear terminal screen</div>
    `,
    'skills': `
      <div class="t-line t-out"><span class="t-tag green">AWS CLOUD</span> EC2, RDS (MySQL), S3, VPC, IAM, EKS, ECR, CloudWatch</div>
      <div class="t-line t-out"><span class="t-tag green">CONTAINERS</span> Docker, Docker Compose, Kubernetes EKS, Nginx</div>
      <div class="t-line t-out"><span class="t-tag green">CI/CD &amp; IaC</span> Jenkins, GitHub Actions, Terraform HCL, Ansible</div>
      <div class="t-line t-out"><span class="t-tag green">OBSERVABILITY</span> Prometheus, Grafana, Node Exporter, CloudWatch</div>
    `,
    'kubectl get pods': `
      <div class="t-line t-out"><span class="t-tag green">running</span> bidinn-backend-prod-7f98b   2/2   UP 42d   IP: 10.0.4.12</div>
      <div class="t-line t-out"><span class="t-tag green">running</span> bidinn-nginx-proxy-4b21a     1/1   UP 42d   IP: 10.0.2.88</div>
      <div class="t-line t-out"><span class="t-tag green">running</span> prometheus-stack-01          1/1   UP 90d   IP: 10.0.5.101</div>
      <div class="t-line t-out"><span class="t-tag green">running</span> pro11-eks-api-node-02        3/3   UP 120d  IP: 10.0.3.45</div>
    `,
    'aws status': `
      <div class="t-line t-out"><span class="t-usr">Region:</span> ap-south-1 (Mumbai / Gurgaon infra)</div>
      <div class="t-line t-out"><span class="t-usr">AWS RDS MySQL SLA:</span> <span class="t-cyan">99.9% Uptime</span> (Multi-AZ Multi-tenant)</div>
      <div class="t-line t-out"><span class="t-usr">CI/CD Deploy Speed:</span> <span class="t-cyan">+50% Faster Releases</span> via Jenkins</div>
      <div class="t-line t-out"><span class="t-usr">Observability:</span> Prometheus + Grafana alerts operational</div>
    `,
    'cat resume': `
      <div class="t-line t-out"><strong>Jiban Kumar Swain</strong> — Senior DevOps Engineer</div>
      <div class="t-line t-out">• 2.6+ Years Exp | Bidinn (Current) | Axeno Consulting (Past)</div>
      <div class="t-line t-out">• AWS Certified Solutions Architect Associate (SAA)</div>
      <div class="t-line t-out">• B.Tech CSE (2022) | Nalanda Institute of Technology</div>
    `,
    'contact': `
      <div class="t-line t-out">📧 Email: <span class="t-cyan">swainjiban2017@gmail.com</span></div>
      <div class="t-line t-out">📞 Phone: <span class="t-cyan">+91 93484 22867</span></div>
      <div class="t-line t-out">💼 LinkedIn: linkedin.com/in/jiban-kumar-swain-95a2411b1</div>
      <div class="t-line t-out">✍️ Blog: jibankumar.hashnode.dev</div>
    `
  };

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim().toLowerCase();
    
    if (cmd === 'clear') {
      terminalOutput.innerHTML = `<div class="t-line t-system">Terminal cleared. Type 'help' for commands.</div>`;
      return;
    }

    // Append Command Prompt line
    const promptLine = document.createElement('div');
    promptLine.className = 't-line t-prompt';
    promptLine.innerHTML = `<span class="t-usr">jiban@aws-cluster</span>:<span class="t-dir">~</span>$ ${rawCmd}`;
    terminalOutput.appendChild(promptLine);

    // Append Result
    const resLine = document.createElement('div');
    if (commandResponses[cmd]) {
      resLine.innerHTML = commandResponses[cmd];
    } else if (cmd !== '') {
      resLine.className = 't-line t-out';
      resLine.innerHTML = `command not found: <span style="color:#ef4444">${rawCmd}</span>. Type <span class="cmd-keyword">'help'</span> for list of commands.`;
    }
    
    if (cmd !== '') terminalOutput.appendChild(resLine);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
  }

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        executeCommand(terminalInput.value);
        terminalInput.value = '';
      }
    });
  }

  quickCmdBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      executeCommand(cmd);
    });
  });

  // 4. PROJECT CATEGORY FILTERS
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const tags = card.getAttribute('data-tags') || '';
        if (filter === 'all' || tags.includes(filter)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 5. CLOUD ARCHITECTURE TOPOLOGY SWITCHER & NODE INSPECTOR
  const btnArchBidinn = document.getElementById('btnArchBidinn');
  const btnArchPro11 = document.getElementById('btnArchPro11');
  const topoBidinn = document.getElementById('topoBidinn');
  const topoPro11 = document.getElementById('topoPro11');
  const nodeTitle = document.getElementById('nodeTitle');
  const nodeDetails = document.getElementById('nodeDetails');

  const archNodeInfo = {
    'igw': {
      title: 'AWS Internet Gateway (IGW)',
      details: 'Connects the Bidinn AWS VPC (10.0.0.0/16) to the public internet. Attached to route tables for public subnet traffic, protected by AWS Shield DDoS mitigation.'
    },
    'nginx': {
      title: 'Nginx Reverse Proxy & Load Balancer',
      details: 'Terminates SSL/TLS certificates, manages HTTP/2 routing, rate-limits incoming API requests, and forwards clean requests to internal app containers. Reduced latency by ~30%.'
    },
    'jenkins': {
      title: 'Jenkins CI/CD Automation Node',
      details: 'Dedicated CI/CD instance handling webhook triggers from Git repositories. Executes Docker image compilation, runs automated unit test suits, and executes deployment scripts. Reduced deployment time by ~50%.'
    },
    'monitoring': {
      title: 'Prometheus & Grafana Observability Suite',
      details: 'Prometheus server scraping Node Exporters and MySQL metric exporters. Custom Grafana dashboard displays real-time CPU utilization, memory pressure, and database queries. Reduced MTTD issue detection by 40%.'
    },
    'app-cluster': {
      title: 'Docker Microservices App Cluster',
      details: 'Isolated Node.js/Express backend containers running inside a private subnet. Managed using Docker & Docker Compose for seamless environment parity across Dev, Staging, and Prod.'
    },
    'rds': {
      title: 'AWS RDS MySQL (Multi-AZ Database)',
      details: 'High-availability relational database instance holding hotel booking transactions and customer accounts. Multi-AZ replication ensures automatic failover with zero data loss. Maintained 99.9% uptime SLA.'
    },
    'sec-s3': {
      title: 'AWS Secrets Manager & S3 Storage',
      details: 'AWS Secrets Manager stores encrypted DB passwords and API credentials (eliminating hardcoded keys). AWS S3 handles automated database snapshots and hotel media asset storage.'
    },
    'eks-control': {
      title: 'AWS EKS Kubernetes Control Plane',
      details: 'Fully managed Kubernetes control plane (v1.28) configured via Terraform IaC for Pro11.live. Orchestrates high-availability pod scheduling across multiple Availability Zones.'
    },
    'ecr': {
      title: 'AWS Elastic Container Registry (ECR)',
      details: 'Private Docker container image registry storing tagged production build images built by Jenkins pipelines before deployment to EKS.'
    },
    'terraform': {
      title: 'Terraform Infrastructure as Code (IaC)',
      details: 'Declarative HCL scripts defining VPC subnets, EKS node groups, IAM roles, security groups, and S3 state storage. Ensures 100% repeatable multi-environment deployments.'
    },
    'pod-app': {
      title: 'Pro11 Backend API Pods (HPA Autoscaled)',
      details: 'Kubernetes Pods running fantasy sports backend logic. Controlled by Horizontal Pod Autoscaler (HPA) to auto-expand replica count during peak live match traffic spikes.'
    },
    'pod-ingress': {
      title: 'Kubernetes Nginx Ingress Controller',
      details: 'Handles layer 7 load balancing inside EKS, mapping hostname routes directly to backend Kubernetes ClusterIP services.'
    },
    'pod-app-b': {
      title: 'EKS Replica Node Group',
      details: 'Secondary worker node pool in ap-south-1b providing multi-AZ fault tolerance.'
    },
    'cloudwatch-obs': {
      title: 'AWS CloudWatch Container Insights Agent',
      details: 'DaemonSet agent collecting pod logs, network throughput, and memory pressure metrics directly to AWS CloudWatch Alarms.'
    }
  };

  function setTopologyView(view) {
    if (view === 'bidinn') {
      btnArchBidinn.classList.add('active');
      btnArchPro11.classList.remove('active');
      topoBidinn.classList.add('active');
      topoPro11.classList.remove('active');
    } else {
      btnArchPro11.classList.add('active');
      btnArchBidinn.classList.remove('active');
      topoPro11.classList.add('active');
      topoBidinn.classList.remove('active');
    }
  }

  if (btnArchBidinn) btnArchBidinn.addEventListener('click', () => setTopologyView('bidinn'));
  if (btnArchPro11) btnArchPro11.addEventListener('click', () => setTopologyView('pro11'));

  // Handle clicks on card buttons ("View Architecture Topology")
  document.querySelectorAll('.view-arch-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const arch = btn.getAttribute('data-arch');
      window.location.hash = '#/architecture';
      setTopologyView(arch);
    });
  });

  // Attach click listeners to SVG Arch Nodes
  const archNodes = document.querySelectorAll('.arch-node');
  archNodes.forEach(node => {
    node.addEventListener('click', () => {
      const key = node.getAttribute('data-node');
      if (archNodeInfo[key]) {
        nodeTitle.textContent = archNodeInfo[key].title;
        nodeDetails.textContent = archNodeInfo[key].details;
      }
    });
  });

  // 6. COPY TO CLIPBOARD BUTTONS
  const copyBtns = document.querySelectorAll('.btn-copy');
  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = btn.textContent;
        btn.textContent = 'Copied!';
        btn.style.background = 'var(--green-accent)';
        btn.style.color = '#000';

        setTimeout(() => {
          btn.textContent = originalText;
          btn.style.background = '';
          btn.style.color = '';
        }, 2000);
      });
    });
  });

  // 7. RESUME MODAL
  const openResumeBtn = document.getElementById('openResumeBtn');
  const closeResumeBtn = document.getElementById('closeResumeBtn');
  const closeResumeBtn2 = document.getElementById('closeResumeBtn2');
  const resumeModal = document.getElementById('resumeModal');

  function toggleResumeModal(open) {
    if (open) {
      resumeModal.classList.add('open');
    } else {
      resumeModal.classList.remove('open');
    }
  }

  if (openResumeBtn) openResumeBtn.addEventListener('click', () => toggleResumeModal(true));
  if (closeResumeBtn) closeResumeBtn.addEventListener('click', () => toggleResumeModal(false));
  if (closeResumeBtn2) closeResumeBtn2.addEventListener('click', () => toggleResumeModal(false));
  if (resumeModal) {
    resumeModal.addEventListener('click', (e) => {
      if (e.target === resumeModal) toggleResumeModal(false);
    });
  }

});

// Contact Form Handler
function handleFormSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('senderName').value;
  const email = document.getElementById('senderEmail').value;
  const message = document.getElementById('senderMessage').value;

  const mailtoUrl = `mailto:swainjiban2017@gmail.com?subject=Portfolio%20Contact%20from%20${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nSender Email: ' + email)}`;
  window.location.href = mailtoUrl;
}
