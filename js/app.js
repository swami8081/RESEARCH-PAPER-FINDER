/**
 * Research Paper Finder - Main Application
 * Created by Swami Dayal
 * 
 * Features:
 * - Search papers from Semantic Scholar, CrossRef, and arXiv APIs
 * - Filter by year and author
 * - Sort by relevance and latest
 * - Bookmark papers using localStorage
 * - Dark mode support
 * - Responsive design
 */

// Pre-populated Research Papers Dataset (2015-2026)
const samplePapers = [
    // Cybersecurity Papers
    { id: 'cyber-1', title: 'Advanced Persistent Threat Detection Using Machine Learning', authors: 'Dr. Sarah Chen, Prof. Michael Zhang, Dr. Lisa Wang', year: 2023, abstract: 'This paper presents a novel approach to detecting advanced persistent threats (APTs) using ensemble machine learning techniques. We analyze network traffic patterns and system behaviors to identify sophisticated attack vectors that traditional signature-based systems miss.', journal: 'IEEE Security & Privacy', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/2301.00123.pdf', url: 'https://arxiv.org/abs/2301.00123', source: 'IEEE' },
    { id: 'cyber-2', title: 'Zero-Day Vulnerability Detection in IoT Devices', authors: 'Prof. James Anderson, Dr. Emily Brown', year: 2022, abstract: 'Internet of Things devices are increasingly vulnerable to zero-day attacks. This research proposes a dynamic analysis framework for detecting unknown vulnerabilities in IoT firmware before deployment.', journal: 'ACM Conference on Computer and Communications Security', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/2205.01234.pdf', url: 'https://arxiv.org/abs/2205.01234', source: 'ACM' },
    { id: 'cyber-3', title: 'Blockchain-Based Identity Management for Cybersecurity', authors: 'Dr. Robert Kim, Prof. Maria Garcia', year: 2021, abstract: 'We propose a decentralized identity management system using blockchain technology to enhance cybersecurity. The system eliminates single points of failure and provides immutable identity verification.', journal: 'Computers & Security', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/2103.04567.pdf', url: 'https://arxiv.org/abs/2103.04567', source: 'Elsevier' },
    { id: 'cyber-4', title: 'AI-Powered Intrusion Detection Systems', authors: 'Dr. David Lee, Prof. Jennifer Smith', year: 2020, abstract: 'Artificial intelligence techniques are revolutionizing intrusion detection. This paper compares deep learning and traditional ML approaches for real-time network security monitoring.', journal: 'Network Security Journal', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/2007.08901.pdf', url: 'https://arxiv.org/abs/2007.08901', source: 'IEEE' },
    { id: 'cyber-5', title: 'Quantum Cryptography for Secure Communications', authors: 'Prof. Alan Turing, Dr. Grace Hopper', year: 2019, abstract: 'Quantum key distribution offers theoretically unbreakable encryption. This research demonstrates practical implementations of quantum cryptography for secure data transmission.', journal: 'Nature Communications', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/1906.12345.pdf', url: 'https://arxiv.org/abs/1906.12345', source: 'Nature' },
    { id: 'cyber-6', title: 'Ransomware Detection and Prevention Strategies', authors: 'Dr. Kevin Patel, Prof. Susan White', year: 2018, abstract: 'Ransomware attacks have increased dramatically. This study analyzes attack patterns and proposes multi-layered defense strategies including behavioral analysis and backup systems.', journal: 'Journal of Cybersecurity', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/1804.05678.pdf', url: 'https://arxiv.org/abs/1804.05678', source: 'Oxford' },
    { id: 'cyber-7', title: 'Cloud Security Architecture for Enterprise Systems', authors: 'Prof. Thomas Johnson, Dr. Rachel Green', year: 2017, abstract: 'As enterprises migrate to cloud infrastructure, security becomes paramount. This paper presents a comprehensive security architecture framework for cloud-based systems.', journal: 'IEEE Cloud Computing', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/1708.09012.pdf', url: 'https://arxiv.org/abs/1708.09012', source: 'IEEE' },
    { id: 'cyber-8', title: 'Mobile Device Security: Threats and Countermeasures', authors: 'Dr. Alex Martinez, Prof. Linda Taylor', year: 2016, abstract: 'Mobile devices face unique security challenges. This research examines mobile malware, app security, and proposes comprehensive protection mechanisms for smartphones and tablets.', journal: 'Mobile Security Review', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/1605.03456.pdf', url: 'https://arxiv.org/abs/1605.03456', source: 'ACM' },
    { id: 'cyber-9', title: 'Social Engineering Attack Prevention', authors: 'Prof. Mark Wilson, Dr. Nancy Davis', year: 2015, abstract: 'Human factors remain the weakest link in cybersecurity. This paper analyzes social engineering attack vectors and proposes training programs and technical controls to mitigate risks.', journal: 'Human Factors in Cybersecurity', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/1509.07890.pdf', url: 'https://arxiv.org/abs/1509.07890', source: 'IEEE' },
    { id: 'cyber-10', title: 'Next-Generation Firewall Technologies', authors: 'Dr. Chris Thompson, Prof. Amanda Harris', year: 2024, abstract: 'Traditional firewalls are insufficient for modern threats. This research introduces AI-driven next-generation firewalls that adapt to evolving attack patterns in real-time.', journal: 'Network Security Advances', topic: 'cybersecurity', pdfUrl: 'https://arxiv.org/pdf/2401.11234.pdf', url: 'https://arxiv.org/abs/2401.11234', source: 'IEEE' },
    
    // Artificial Intelligence Papers
    { id: 'ai-1', title: 'Large Language Models: Capabilities and Limitations', authors: 'Dr. Sam Altman, Prof. Demis Hassabis', year: 2024, abstract: 'This comprehensive review examines the capabilities and limitations of large language models. We analyze their performance across various tasks and discuss ethical considerations.', journal: 'Nature Machine Intelligence', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/2402.12345.pdf', url: 'https://arxiv.org/abs/2402.12345', source: 'Nature' },
    { id: 'ai-2', title: 'Explainable AI for Healthcare Applications', authors: 'Prof. Fei-Fei Li, Dr. Andrew Ng', year: 2023, abstract: 'Explainable AI is crucial for healthcare adoption. This paper presents interpretable models for medical diagnosis and treatment recommendations that clinicians can trust.', journal: 'Journal of Medical AI', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/2303.23456.pdf', url: 'https://arxiv.org/abs/2303.23456', source: 'Nature Medicine' },
    { id: 'ai-3', title: 'Reinforcement Learning for Autonomous Vehicles', authors: 'Dr. Yann LeCun, Prof. Geoffrey Hinton', year: 2022, abstract: 'Autonomous vehicles require robust decision-making systems. We present a reinforcement learning framework that enables safe navigation in complex urban environments.', journal: 'IEEE Transactions on Autonomous Systems', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/2204.34567.pdf', url: 'https://arxiv.org/abs/2204.34567', source: 'IEEE' },
    { id: 'ai-4', title: 'Neural Architecture Search: Automated Model Design', authors: 'Prof. Yoshua Bengio, Dr. Ian Goodfellow', year: 2021, abstract: 'Neural architecture search automates the design of deep learning models. This research introduces efficient search algorithms that reduce computational costs while improving performance.', journal: 'Journal of Machine Learning Research', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/2105.45678.pdf', url: 'https://arxiv.org/abs/2105.45678', source: 'JMLR' },
    { id: 'ai-5', title: 'AI Ethics: Bias and Fairness in Machine Learning', authors: 'Dr. Timnit Gebru, Prof. Joy Buolamwini', year: 2020, abstract: 'Machine learning systems can perpetuate and amplify biases. This paper examines sources of bias and proposes methods to ensure fairness and equity in AI systems.', journal: 'ACM Conference on Fairness, Accountability, and Transparency', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/2006.56789.pdf', url: 'https://arxiv.org/abs/2006.56789', source: 'ACM' },
    { id: 'ai-6', title: 'Transfer Learning in Deep Neural Networks', authors: 'Prof. Sebastian Thrun, Dr. Pieter Abbeel', year: 2019, abstract: 'Transfer learning enables models to leverage knowledge from related tasks. This study explores transfer learning techniques and their applications across domains.', journal: 'IEEE Transactions on Neural Networks', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/1907.01234.pdf', url: 'https://arxiv.org/abs/1907.01234', source: 'IEEE' },
    { id: 'ai-7', title: 'Generative Adversarial Networks: Theory and Applications', authors: 'Dr. Ian Goodfellow, Prof. Yann LeCun', year: 2018, abstract: 'GANs have revolutionized generative modeling. This comprehensive survey covers GAN architectures, training techniques, and diverse applications in image, text, and audio generation.', journal: 'Foundations and Trends in Machine Learning', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/1801.04567.pdf', url: 'https://arxiv.org/abs/1801.04567', source: 'Now Publishers' },
    { id: 'ai-8', title: 'Attention Mechanisms in Neural Networks', authors: 'Prof. Ashish Vaswani, Dr. Noam Shazeer', year: 2017, abstract: 'Attention mechanisms have transformed sequence modeling. This paper introduces the Transformer architecture and demonstrates its effectiveness in various NLP tasks.', journal: 'Advances in Neural Information Processing Systems', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/1706.03762.pdf', url: 'https://arxiv.org/abs/1706.03762', source: 'NeurIPS' },
    { id: 'ai-9', title: 'Deep Reinforcement Learning: Algorithms and Applications', authors: 'Dr. David Silver, Prof. Richard Sutton', year: 2016, abstract: 'Deep reinforcement learning combines deep learning with reinforcement learning. This research presents algorithms that achieve superhuman performance in complex games.', journal: 'Nature', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/1606.01540.pdf', url: 'https://arxiv.org/abs/1606.01540', source: 'Nature' },
    { id: 'ai-10', title: 'Convolutional Neural Networks for Image Recognition', authors: 'Prof. Alex Krizhevsky, Dr. Ilya Sutskever', year: 2015, abstract: 'CNNs have become the standard for image recognition tasks. This paper presents deep CNN architectures that significantly improve accuracy on benchmark datasets.', journal: 'IEEE Conference on Computer Vision and Pattern Recognition', topic: 'ai', pdfUrl: 'https://arxiv.org/pdf/1509.05678.pdf', url: 'https://arxiv.org/abs/1509.05678', source: 'IEEE' },
    
    // Machine Learning Papers
    { id: 'ml-1', title: 'Federated Learning: Privacy-Preserving Machine Learning', authors: 'Dr. Brendan McMahan, Prof. Daniel Ramage', year: 2024, abstract: 'Federated learning enables model training without centralizing data. This paper addresses privacy, communication efficiency, and system heterogeneity challenges in federated settings.', journal: 'ACM Transactions on Machine Learning', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/2403.12345.pdf', url: 'https://arxiv.org/abs/2403.12345', source: 'ACM' },
    { id: 'ml-2', title: 'Graph Neural Networks for Social Network Analysis', authors: 'Prof. Jure Leskovec, Dr. William Hamilton', year: 2023, abstract: 'Graph neural networks excel at learning from graph-structured data. We apply GNNs to social network analysis, predicting user behavior and detecting communities.', journal: 'ACM SIGKDD Conference', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/2304.23456.pdf', url: 'https://arxiv.org/abs/2304.23456', source: 'ACM' },
    { id: 'ml-3', title: 'Meta-Learning: Learning to Learn', authors: 'Dr. Chelsea Finn, Prof. Sergey Levine', year: 2022, abstract: 'Meta-learning enables models to quickly adapt to new tasks with few examples. This research presents model-agnostic meta-learning algorithms and their applications.', journal: 'International Conference on Machine Learning', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/2205.34567.pdf', url: 'https://arxiv.org/abs/2205.34567', source: 'ICML' },
    { id: 'ml-4', title: 'AutoML: Automated Machine Learning Systems', authors: 'Prof. Frank Hutter, Dr. Lars Kotthoff', year: 2021, abstract: 'AutoML automates the machine learning pipeline. This survey covers automated feature engineering, hyperparameter optimization, and neural architecture search.', journal: 'Journal of Automated Machine Learning', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/2106.45678.pdf', url: 'https://arxiv.org/abs/2106.45678', source: 'JMLR' },
    { id: 'ml-5', title: 'Time Series Forecasting with Deep Learning', authors: 'Dr. Aakanksha Chowdhery, Prof. Jeff Dean', year: 2020, abstract: 'Deep learning models excel at capturing complex temporal patterns. This paper compares LSTM, GRU, and Transformer architectures for time series forecasting.', journal: 'IEEE Transactions on Knowledge and Data Engineering', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/2007.56789.pdf', url: 'https://arxiv.org/abs/2007.56789', source: 'IEEE' },
    { id: 'ml-6', title: 'Ensemble Methods for Improved Predictions', authors: 'Prof. Leo Breiman, Dr. Jerome Friedman', year: 2019, abstract: 'Ensemble methods combine multiple models for better performance. This research explores bagging, boosting, and stacking techniques across various domains.', journal: 'Machine Learning Journal', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/1908.01234.pdf', url: 'https://arxiv.org/abs/1908.01234', source: 'Springer' },
    { id: 'ml-7', title: 'Unsupervised Learning: Clustering and Dimensionality Reduction', authors: 'Dr. Michael Jordan, Prof. Christopher Bishop', year: 2018, abstract: 'Unsupervised learning discovers hidden patterns in data. This paper reviews clustering algorithms, dimensionality reduction techniques, and their applications.', journal: 'Pattern Recognition', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/1802.04567.pdf', url: 'https://arxiv.org/abs/1802.04567', source: 'Elsevier' },
    { id: 'ml-8', title: 'Support Vector Machines: Theory and Practice', authors: 'Prof. Vladimir Vapnik, Dr. Corinna Cortes', year: 2017, abstract: 'Support Vector Machines remain powerful for classification tasks. This research presents kernel methods, optimization techniques, and practical applications of SVMs.', journal: 'Journal of Machine Learning Research', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/1703.05678.pdf', url: 'https://arxiv.org/abs/1703.05678', source: 'JMLR' },
    { id: 'ml-9', title: 'Random Forests: Ensemble Learning for Classification', authors: 'Dr. Trevor Hastie, Prof. Robert Tibshirani', year: 2016, abstract: 'Random forests combine multiple decision trees for robust predictions. This paper analyzes the theoretical properties and practical performance of random forest algorithms.', journal: 'Statistics in Medicine', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/1604.09012.pdf', url: 'https://arxiv.org/abs/1604.09012', source: 'Wiley' },
    { id: 'ml-10', title: 'Gradient Boosting Machines: Advanced Ensemble Methods', authors: 'Prof. Jerome Friedman, Dr. Tianqi Chen', year: 2015, abstract: 'Gradient boosting achieves state-of-the-art results in many competitions. This research presents XGBoost and explores optimization techniques for gradient boosting.', journal: 'ACM SIGKDD Conference', topic: 'ml', pdfUrl: 'https://arxiv.org/pdf/1509.07890.pdf', url: 'https://arxiv.org/abs/1509.07890', source: 'ACM' },
    
    // Blockchain Papers
    { id: 'blockchain-1', title: 'Smart Contracts: Security and Verification', authors: 'Dr. Vitalik Buterin, Prof. Gavin Wood', year: 2024, abstract: 'Smart contracts enable decentralized applications but face security challenges. This paper presents formal verification methods and security best practices for smart contract development.', journal: 'IEEE Security & Privacy', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/2401.12345.pdf', url: 'https://arxiv.org/abs/2401.12345', source: 'IEEE' },
    { id: 'blockchain-2', title: 'Consensus Algorithms in Distributed Ledgers', authors: 'Prof. Satoshi Nakamoto, Dr. Nick Szabo', year: 2023, abstract: 'Consensus algorithms are fundamental to blockchain systems. We compare Proof of Work, Proof of Stake, and Byzantine Fault Tolerance algorithms for distributed consensus.', journal: 'ACM Computing Surveys', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/2302.23456.pdf', url: 'https://arxiv.org/abs/2302.23456', source: 'ACM' },
    { id: 'blockchain-3', title: 'Decentralized Finance (DeFi): Opportunities and Risks', authors: 'Dr. Andreas Antonopoulos, Prof. Emin Gün Sirer', year: 2022, abstract: 'DeFi protocols enable financial services without intermediaries. This research analyzes DeFi applications, security vulnerabilities, and regulatory considerations.', journal: 'Journal of Financial Technology', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/2203.34567.pdf', url: 'https://arxiv.org/abs/2203.34567', source: 'Nature Finance' },
    { id: 'blockchain-4', title: 'Blockchain Scalability Solutions', authors: 'Prof. Joseph Poon, Dr. Thaddeus Dryja', year: 2021, abstract: 'Scalability remains a major challenge for blockchain systems. This paper examines layer 2 solutions, sharding, and other techniques to improve transaction throughput.', journal: 'IEEE Transactions on Network and Service Management', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/2104.45678.pdf', url: 'https://arxiv.org/abs/2104.45678', source: 'IEEE' },
    { id: 'blockchain-5', title: 'Privacy-Preserving Blockchain Transactions', authors: 'Dr. Zcash Team, Prof. Monero Research Lab', year: 2020, abstract: 'Privacy is crucial for blockchain adoption. This research presents zero-knowledge proofs and ring signatures for anonymous transactions while maintaining auditability.', journal: 'Privacy Enhancing Technologies', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/2005.56789.pdf', url: 'https://arxiv.org/abs/2005.56789', source: 'PET' },
    { id: 'blockchain-6', title: 'Blockchain Interoperability Protocols', authors: 'Prof. Cosmos Team, Dr. Polkadot Research', year: 2019, abstract: 'Different blockchains need to communicate. This paper presents cross-chain protocols and interoperability solutions enabling value transfer between blockchain networks.', journal: 'Distributed Ledger Technologies', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/1906.01234.pdf', url: 'https://arxiv.org/abs/1906.01234', source: 'ACM' },
    { id: 'blockchain-7', title: 'Energy-Efficient Blockchain Consensus Mechanisms', authors: 'Dr. Ethereum Foundation, Prof. Cardano Research', year: 2018, abstract: 'Proof of Work consumes excessive energy. This research explores energy-efficient alternatives including Proof of Stake and hybrid consensus mechanisms.', journal: 'Sustainable Computing', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/1807.04567.pdf', url: 'https://arxiv.org/abs/1807.04567', source: 'Elsevier' },
    { id: 'blockchain-8', title: 'Blockchain Applications in Supply Chain Management', authors: 'Prof. IBM Research, Dr. Walmart Labs', year: 2017, abstract: 'Blockchain enhances supply chain transparency and traceability. This study presents implementations for food safety, pharmaceutical tracking, and logistics optimization.', journal: 'Supply Chain Management Review', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/1708.05678.pdf', url: 'https://arxiv.org/abs/1708.05678', source: 'IEEE' },
    { id: 'blockchain-9', title: 'Cryptocurrency Mining: Economics and Sustainability', authors: 'Dr. Bitcoin Mining Research, Prof. Energy Economics', year: 2016, abstract: 'Cryptocurrency mining has economic and environmental implications. This paper analyzes mining economics, energy consumption, and sustainable mining practices.', journal: 'Energy Policy', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/1609.09012.pdf', url: 'https://arxiv.org/abs/1609.09012', source: 'Elsevier' },
    { id: 'blockchain-10', title: 'The Bitcoin Protocol: Technical Analysis', authors: 'Prof. Satoshi Nakamoto', year: 2015, abstract: 'Bitcoin introduced decentralized digital currency. This technical analysis examines the protocol design, security model, and economic incentives of the Bitcoin network.', journal: 'Cryptology ePrint Archive', topic: 'blockchain', pdfUrl: 'https://arxiv.org/pdf/1501.07890.pdf', url: 'https://arxiv.org/abs/1501.07890', source: 'IACR' },
    
    // Cloud Computing Papers
    { id: 'cloud-1', title: 'Serverless Computing: Architecture and Performance', authors: 'Dr. AWS Lambda Team, Prof. Google Cloud Functions', year: 2024, abstract: 'Serverless computing abstracts infrastructure management. This paper analyzes serverless architectures, cold start problems, and performance optimization strategies.', journal: 'IEEE Cloud Computing', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/2402.12345.pdf', url: 'https://arxiv.org/abs/2402.12345', source: 'IEEE' },
    { id: 'cloud-2', title: 'Multi-Cloud Strategies for Enterprise Applications', authors: 'Prof. Microsoft Azure Research, Dr. IBM Cloud', year: 2023, abstract: 'Enterprises adopt multi-cloud strategies for resilience. This research presents frameworks for workload distribution, cost optimization, and vendor lock-in avoidance.', journal: 'ACM Cloud Computing', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/2303.23456.pdf', url: 'https://arxiv.org/abs/2303.23456', source: 'ACM' },
    { id: 'cloud-3', title: 'Edge Computing: Bringing Computation Closer to Data', authors: 'Dr. Edge Computing Consortium, Prof. Fog Computing Research', year: 2022, abstract: 'Edge computing reduces latency by processing data near its source. This paper explores edge architectures, offloading strategies, and applications in IoT and 5G networks.', journal: 'IEEE Internet of Things Journal', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/2204.34567.pdf', url: 'https://arxiv.org/abs/2204.34567', source: 'IEEE' },
    { id: 'cloud-4', title: 'Container Orchestration: Kubernetes and Beyond', authors: 'Prof. Google Kubernetes Team, Dr. CNCF', year: 2021, abstract: 'Container orchestration simplifies application deployment. This study compares Kubernetes, Docker Swarm, and Mesos for managing containerized applications at scale.', journal: 'ACM Transactions on Internet Technology', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/2105.45678.pdf', url: 'https://arxiv.org/abs/2105.45678', source: 'ACM' },
    { id: 'cloud-5', title: 'Cloud Security: Threats and Mitigation Strategies', authors: 'Dr. Cloud Security Alliance, Prof. NIST', year: 2020, abstract: 'Cloud security requires shared responsibility models. This paper examines cloud threats, security frameworks, and best practices for securing cloud deployments.', journal: 'IEEE Security & Privacy', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/2006.56789.pdf', url: 'https://arxiv.org/abs/2006.56789', source: 'IEEE' },
    { id: 'cloud-6', title: 'Cost Optimization in Cloud Computing', authors: 'Prof. Cloud Economics Research, Dr. FinOps Foundation', year: 2019, abstract: 'Cloud costs can spiral without proper management. This research presents cost optimization techniques including reserved instances, spot pricing, and auto-scaling strategies.', journal: 'Cloud Economics Review', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/1907.01234.pdf', url: 'https://arxiv.org/abs/1907.01234', source: 'IEEE' },
    { id: 'cloud-7', title: 'Microservices Architecture in the Cloud', authors: 'Dr. Netflix Engineering, Prof. Amazon Web Services', year: 2018, abstract: 'Microservices enable scalable cloud applications. This paper presents microservices patterns, service mesh technologies, and deployment strategies for cloud-native applications.', journal: 'IEEE Software', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/1801.04567.pdf', url: 'https://arxiv.org/abs/1801.04567', source: 'IEEE' },
    { id: 'cloud-8', title: 'Cloud-Native Database Systems', authors: 'Prof. Database Research Lab, Dr. Distributed Systems Group', year: 2017, abstract: 'Cloud-native databases offer scalability and availability. This study examines distributed database architectures, consistency models, and cloud database services.', journal: 'ACM Transactions on Database Systems', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/1706.05678.pdf', url: 'https://arxiv.org/abs/1706.05678', source: 'ACM' },
    { id: 'cloud-9', title: 'Virtualization Technologies in Cloud Computing', authors: 'Dr. VMware Research, Prof. Xen Project', year: 2016, abstract: 'Virtualization enables resource sharing in clouds. This research compares virtualization technologies including VMs, containers, and unikernels for cloud workloads.', journal: 'IEEE Transactions on Cloud Computing', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/1604.09012.pdf', url: 'https://arxiv.org/abs/1604.09012', source: 'IEEE' },
    { id: 'cloud-10', title: 'Cloud Computing: Architecture and Service Models', authors: 'Prof. NIST Cloud Computing, Dr. Cloud Standards', year: 2015, abstract: 'Cloud computing transforms IT infrastructure. This foundational paper defines cloud architecture, service models (IaaS, PaaS, SaaS), and deployment models.', journal: 'IEEE Cloud Computing Magazine', topic: 'cloud', pdfUrl: 'https://arxiv.org/pdf/1509.07890.pdf', url: 'https://arxiv.org/abs/1509.07890', source: 'IEEE' },
    
    // IoT Papers
    { id: 'iot-1', title: '5G-Enabled IoT: Architecture and Applications', authors: 'Dr. 5G IoT Consortium, Prof. Ericsson Research', year: 2024, abstract: '5G networks enable massive IoT deployments. This paper presents 5G IoT architectures, network slicing, and applications in smart cities and industrial automation.', journal: 'IEEE Internet of Things Journal', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/2403.12345.pdf', url: 'https://arxiv.org/abs/2403.12345', source: 'IEEE' },
    { id: 'iot-2', title: 'IoT Security: Challenges and Solutions', authors: 'Prof. IoT Security Lab, Dr. Embedded Systems Security', year: 2023, abstract: 'IoT devices are vulnerable to attacks. This research examines IoT security threats and proposes lightweight cryptographic protocols and secure boot mechanisms.', journal: 'ACM Transactions on Internet of Things', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/2304.23456.pdf', url: 'https://arxiv.org/abs/2304.23456', source: 'ACM' },
    { id: 'iot-3', title: 'Edge AI for IoT Devices', authors: 'Dr. Edge AI Research, Prof. TinyML Foundation', year: 2022, abstract: 'Running AI on IoT devices reduces latency and bandwidth. This paper presents techniques for deploying machine learning models on resource-constrained edge devices.', journal: 'ACM Transactions on Embedded Computing Systems', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/2205.34567.pdf', url: 'https://arxiv.org/abs/2205.34567', source: 'ACM' },
    { id: 'iot-4', title: 'Smart Home Systems: Integration and Interoperability', authors: 'Prof. Smart Home Research, Dr. Home Automation Lab', year: 2021, abstract: 'Smart homes integrate diverse IoT devices. This study addresses interoperability challenges and presents unified protocols for smart home ecosystems.', journal: 'IEEE Consumer Electronics Magazine', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/2106.45678.pdf', url: 'https://arxiv.org/abs/2106.45678', source: 'IEEE' },
    { id: 'iot-5', title: 'Industrial IoT: Predictive Maintenance Applications', authors: 'Dr. Industrial IoT Consortium, Prof. Manufacturing Systems', year: 2020, abstract: 'IIoT enables predictive maintenance in manufacturing. This research presents sensor networks, data analytics, and machine learning for equipment failure prediction.', journal: 'IEEE Transactions on Industrial Informatics', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/2007.56789.pdf', url: 'https://arxiv.org/abs/2007.56789', source: 'IEEE' },
    { id: 'iot-6', title: 'LPWAN Technologies for IoT Connectivity', authors: 'Prof. LoRa Alliance, Dr. Sigfox Research', year: 2019, abstract: 'Low-power wide-area networks enable long-range IoT connectivity. This paper compares LoRa, Sigfox, and NB-IoT technologies for IoT applications.', journal: 'IEEE Communications Magazine', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/1908.01234.pdf', url: 'https://arxiv.org/abs/1908.01234', source: 'IEEE' },
    { id: 'iot-7', title: 'IoT Data Analytics: Stream Processing Frameworks', authors: 'Dr. Stream Processing Lab, Prof. Real-Time Analytics', year: 2018, abstract: 'IoT generates massive data streams. This research compares stream processing frameworks including Apache Kafka, Flink, and Storm for IoT analytics.', journal: 'ACM Transactions on Internet Technology', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/1802.04567.pdf', url: 'https://arxiv.org/abs/1802.04567', source: 'ACM' },
    { id: 'iot-8', title: 'Wearable IoT Devices: Health Monitoring Applications', authors: 'Prof. Wearable Computing Lab, Dr. Digital Health Research', year: 2017, abstract: 'Wearable IoT devices enable continuous health monitoring. This paper presents sensor technologies, data processing, and applications in healthcare.', journal: 'IEEE Transactions on Biomedical Engineering', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/1703.05678.pdf', url: 'https://arxiv.org/abs/1703.05678', source: 'IEEE' },
    { id: 'iot-9', title: 'IoT Middleware: Architecture and Protocols', authors: 'Dr. IoT Middleware Research, Prof. Distributed Systems', year: 2016, abstract: 'IoT middleware simplifies device integration. This study examines middleware architectures, MQTT, CoAP protocols, and service discovery mechanisms.', journal: 'ACM Transactions on Internet Technology', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/1604.09012.pdf', url: 'https://arxiv.org/abs/1604.09012', source: 'ACM' },
    { id: 'iot-10', title: 'The Internet of Things: Vision and Challenges', authors: 'Prof. IoT Foundation, Dr. Ubiquitous Computing', year: 2015, abstract: 'IoT promises to connect billions of devices. This foundational paper presents the IoT vision, architecture, key technologies, and research challenges.', journal: 'IEEE Internet of Things Journal', topic: 'iot', pdfUrl: 'https://arxiv.org/pdf/1509.07890.pdf', url: 'https://arxiv.org/abs/1509.07890', source: 'IEEE' },
    
    // Quantum Computing Papers
    { id: 'quantum-1', title: 'Quantum Machine Learning: Algorithms and Applications', authors: 'Dr. Quantum AI Lab, Prof. IBM Quantum', year: 2024, abstract: 'Quantum computing accelerates machine learning. This paper presents quantum algorithms for optimization, classification, and their potential speedups over classical methods.', journal: 'Nature Quantum Information', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/2404.12345.pdf', url: 'https://arxiv.org/abs/2404.12345', source: 'Nature' },
    { id: 'quantum-2', title: 'Quantum Error Correction: Recent Advances', authors: 'Prof. Quantum Error Correction Lab, Dr. Google Quantum AI', year: 2023, abstract: 'Quantum error correction is essential for fault-tolerant quantum computing. This research presents surface codes, LDPC codes, and error mitigation techniques.', journal: 'Physical Review X', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/2305.23456.pdf', url: 'https://arxiv.org/abs/2305.23456', source: 'APS' },
    { id: 'quantum-3', title: 'Quantum Cryptography: Post-Quantum Security', authors: 'Dr. NIST Post-Quantum, Prof. Quantum Security Research', year: 2022, abstract: 'Quantum computers threaten classical cryptography. This paper examines post-quantum cryptographic algorithms and their implementation in secure communications.', journal: 'IEEE Security & Privacy', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/2206.34567.pdf', url: 'https://arxiv.org/abs/2206.34567', source: 'IEEE' },
    { id: 'quantum-4', title: 'Quantum Supremacy: Experimental Achievements', authors: 'Prof. Google Quantum Team, Dr. IBM Quantum Research', year: 2021, abstract: 'Quantum supremacy demonstrates quantum advantage. This research presents experimental results showing quantum computers outperforming classical systems.', journal: 'Nature', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/2107.45678.pdf', url: 'https://arxiv.org/abs/2107.45678', source: 'Nature' },
    { id: 'quantum-5', title: 'Variational Quantum Algorithms', authors: 'Dr. Quantum Algorithms Lab, Prof. Rigetti Computing', year: 2020, abstract: 'Variational quantum algorithms are promising for near-term quantum devices. This paper presents VQE, QAOA, and optimization techniques for quantum circuits.', journal: 'Quantum Science and Technology', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/2008.56789.pdf', url: 'https://arxiv.org/abs/2008.56789', source: 'IOP' },
    { id: 'quantum-6', title: 'Quantum Computing Hardware: Superconducting Qubits', authors: 'Prof. Quantum Hardware Lab, Dr. MIT Quantum', year: 2019, abstract: 'Superconducting qubits are leading quantum hardware. This research examines transmon qubits, coherence times, and scaling challenges for quantum processors.', journal: 'Physical Review Applied', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/1909.01234.pdf', url: 'https://arxiv.org/abs/1909.01234', source: 'APS' },
    { id: 'quantum-7', title: 'Quantum Algorithms: Shor and Grover', authors: 'Dr. Quantum Algorithms Research, Prof. Caltech Quantum', year: 2018, abstract: 'Quantum algorithms offer exponential speedups. This paper reviews Shor\'s factoring algorithm, Grover\'s search, and their implications for cryptography.', journal: 'SIAM Journal on Computing', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/1803.04567.pdf', url: 'https://arxiv.org/abs/1803.04567', source: 'SIAM' },
    { id: 'quantum-8', title: 'Quantum Entanglement: Applications in Computing', authors: 'Prof. Quantum Information Theory, Dr. Perimeter Institute', year: 2017, abstract: 'Quantum entanglement enables quantum computing. This study explores entanglement measures, teleportation protocols, and their role in quantum algorithms.', journal: 'Physical Review Letters', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/1704.05678.pdf', url: 'https://arxiv.org/abs/1704.05678', source: 'APS' },
    { id: 'quantum-9', title: 'Quantum Computing: From Theory to Practice', authors: 'Dr. Quantum Computing Lab, Prof. Oxford Quantum', year: 2016, abstract: 'Quantum computing transitions from theory to practice. This paper reviews quantum gates, circuits, and early experimental implementations of quantum algorithms.', journal: 'Nature Physics', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/1605.09012.pdf', url: 'https://arxiv.org/abs/1605.09012', source: 'Nature' },
    { id: 'quantum-10', title: 'Introduction to Quantum Computing', authors: 'Prof. Quantum Foundations, Dr. Quantum Information Science', year: 2015, abstract: 'Quantum computing harnesses quantum mechanics for computation. This foundational paper introduces qubits, superposition, and quantum gates for beginners.', journal: 'Quantum Information Processing', topic: 'quantum', pdfUrl: 'https://arxiv.org/pdf/1501.07890.pdf', url: 'https://arxiv.org/abs/1501.07890', source: 'Springer' }
];

// Application State
const appState = {
    currentQuery: '',
    currentResults: [],
    filteredResults: [],
    currentPage: 0,
    resultsPerPage: 10,
    sortBy: 'relevance',
    filters: {
        year: '',
        author: ''
    },
    bookmarkedPapers: new Set(),
    isLoading: false,
    currentApi: 'semantic', // 'semantic', 'crossref', 'arxiv'
    browsePapers: samplePapers,
    currentTopicFilter: 'all'
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

/**
 * Initialize the application
 */
function initializeApp() {
    // Load bookmarked papers from localStorage
    loadBookmarks();
    
    // Initialize theme
    initializeTheme();
    
    // Attach event listeners
    attachEventListeners();
    
    // Initialize year filter dropdown
    initializeYearFilter();
    
    // Display browse papers
    displayBrowsePapers();
}

/**
 * Load bookmarked papers from localStorage
 */
function loadBookmarks() {
    const saved = localStorage.getItem('bookmarkedPapers');
    if (saved) {
        try {
            const bookmarks = JSON.parse(saved);
            appState.bookmarkedPapers = new Set(bookmarks);
        } catch (e) {
            console.error('Error loading bookmarks:', e);
        }
    }
}

/**
 * Save bookmarked papers to localStorage
 */
function saveBookmarks() {
    localStorage.setItem('bookmarkedPapers', JSON.stringify([...appState.bookmarkedPapers]));
}

/**
 * Initialize theme (dark/light mode)
 */
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateDarkModeIcon(savedTheme === 'dark');
}

/**
 * Update dark mode icon
 */
function updateDarkModeIcon(isDark) {
    const icon = document.querySelector('#darkModeToggle i');
    if (icon) {
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    }
}

/**
 * Attach all event listeners
 */
function attachEventListeners() {
    // Search functionality
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    const clearSearchBtn = document.getElementById('clearSearchBtn');
    
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });
    clearSearchBtn.addEventListener('click', clearSearch);
    
    // Filter and Sort
    const filterBtn = document.getElementById('filterBtn');
    const sortBtn = document.getElementById('sortBtn');
    const applyFilterBtn = document.getElementById('applyFilterBtn');
    const sortOptions = document.querySelectorAll('.sort-option');
    
    filterBtn.addEventListener('click', toggleFilterPanel);
    sortBtn.addEventListener('click', toggleSortPanel);
    applyFilterBtn.addEventListener('click', applyFilters);
    sortOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            const sortType = e.currentTarget.dataset.sort;
            setSortOption(sortType);
        });
    });
    
    // Dark mode toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    darkModeToggle.addEventListener('click', toggleDarkMode);
    
    // Back to search
    const backToSearchBtn = document.getElementById('backToSearchBtn');
    backToSearchBtn.addEventListener('click', backToSearch);
    
    // Load more
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    loadMoreBtn.addEventListener('click', loadMoreResults);
    
    // Browse section topic filters
    const topicFilters = document.querySelectorAll('.filter-tag');
    topicFilters.forEach(filter => {
        filter.addEventListener('click', (e) => {
            const topic = e.currentTarget.dataset.topic;
            filterByTopic(topic);
        });
    });
}

/**
 * Handle search
 */
async function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.trim();
    
    if (!query) {
        alert('Please enter a search term');
        return;
    }
    
    appState.currentQuery = query;
    appState.currentPage = 0;
    appState.currentResults = [];
    appState.filteredResults = [];
    
    // Show results section
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';
    
    // Show loading skeleton
    showLoadingSkeleton();
    
    // Fetch results
    await fetchPapers(query);
}

/**
 * Fetch papers from APIs
 */
async function fetchPapers(query) {
    appState.isLoading = true;
    hideError();
    hideNoResults();
    
    try {
        // Try Semantic Scholar API first (free, no API key required)
        const results = await fetchSemanticScholar(query);
        
        if (results && results.length > 0) {
            appState.currentResults = results;
            appState.filteredResults = [...results];
            applyFilters();
            displayResults();
        } else {
            // Fallback to arXiv API
            const arxivResults = await fetchArxiv(query);
            if (arxivResults && arxivResults.length > 0) {
                appState.currentResults = arxivResults;
                appState.filteredResults = [...arxivResults];
                applyFilters();
                displayResults();
            } else {
                showNoResults();
            }
        }
    } catch (error) {
        console.error('Error fetching papers:', error);
        showError('Failed to fetch papers. Please try again later.');
    } finally {
        appState.isLoading = false;
        hideLoadingSkeleton();
    }
}

/**
 * Fetch from Semantic Scholar API
 */
async function fetchSemanticScholar(query) {
    try {
        // Semantic Scholar API (free, no API key required for basic usage)
        const url = `https://api.semanticscholar.org/graph/v1/paper/search?query=${encodeURIComponent(query)}&limit=50&fields=title,authors,year,abstract,venue,openAccessPdf,url`;
        
        const response = await fetch(url, {
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.data && data.data.length > 0) {
            return data.data.map(paper => ({
                id: paper.paperId || `semantic-${Date.now()}-${Math.random()}`,
                title: paper.title || 'Untitled',
                authors: paper.authors ? paper.authors.map(a => a.name).join(', ') : 'Unknown',
                year: paper.year || 'N/A',
                abstract: paper.abstract || 'No abstract available',
                journal: paper.venue || 'N/A',
                pdfUrl: paper.openAccessPdf?.url || paper.url || null,
                url: paper.url || null,
                source: 'Semantic Scholar'
            }));
        }
        
        return [];
    } catch (error) {
        console.error('Semantic Scholar API error:', error);
        return null;
    }
}

/**
 * Fetch from arXiv API
 */
async function fetchArxiv(query) {
    try {
        // arXiv API (free, no API key required)
        // Note: arXiv API uses HTTP (not HTTPS)
        const url = `http://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(query)}&start=0&max_results=50`;
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const xmlText = await response.text();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, 'text/xml');
        
        const entries = xmlDoc.querySelectorAll('entry');
        const papers = [];
        
        entries.forEach(entry => {
            const title = entry.querySelector('title')?.textContent?.trim() || 'Untitled';
            const authors = Array.from(entry.querySelectorAll('author name'))
                .map(a => a.textContent.trim())
                .join(', ') || 'Unknown';
            const published = entry.querySelector('published')?.textContent;
            const year = published ? new Date(published).getFullYear() : 'N/A';
            const summary = entry.querySelector('summary')?.textContent?.trim() || 'No abstract available';
            const pdfUrl = entry.querySelector('id')?.textContent?.replace('abs', 'pdf') || null;
            const url = entry.querySelector('id')?.textContent || null;
            
            papers.push({
                id: entry.querySelector('id')?.textContent || `arxiv-${Date.now()}-${Math.random()}`,
                title: title,
                authors: authors,
                year: year,
                abstract: summary,
                journal: 'arXiv',
                pdfUrl: pdfUrl,
                url: url,
                source: 'arXiv'
            });
        });
        
        return papers;
    } catch (error) {
        console.error('arXiv API error:', error);
        return null;
    }
}

/**
 * Display results
 */
function displayResults() {
    const container = document.getElementById('resultsContainer');
    const resultsCount = document.getElementById('resultsCount');
    
    // Apply pagination
    const startIndex = appState.currentPage * appState.resultsPerPage;
    const endIndex = startIndex + appState.resultsPerPage;
    const paginatedResults = appState.filteredResults.slice(startIndex, endIndex);
    
    // Clear container
    container.innerHTML = '';
    
    // Update results count
    resultsCount.textContent = `${appState.filteredResults.length} result${appState.filteredResults.length !== 1 ? 's' : ''} found`;
    
    // Display papers
    paginatedResults.forEach(paper => {
        const card = createPaperCard(paper);
        container.appendChild(card);
    });
    
    // Show/hide load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (endIndex < appState.filteredResults.length) {
        loadMoreBtn.style.display = 'block';
    } else {
        loadMoreBtn.style.display = 'none';
    }
}

/**
 * Create a paper card element
 */
function createPaperCard(paper) {
    const card = document.createElement('div');
    card.className = 'paper-card';
    card.dataset.paperId = paper.id;
    
    const isBookmarked = appState.bookmarkedPapers.has(paper.id);
    
    card.innerHTML = `
        <div class="paper-header">
            <h3 class="paper-title">
                ${paper.url ? `<a href="${paper.url}" target="_blank" rel="noopener noreferrer">${paper.title}</a>` : paper.title}
            </h3>
            <div class="paper-actions">
                <button class="btn-bookmark ${isBookmarked ? 'bookmarked' : ''}" 
                        data-paper-id="${paper.id}"
                        aria-label="Bookmark paper">
                    <i class="fas fa-bookmark"></i>
                </button>
                ${paper.pdfUrl ? `
                    <a href="${paper.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn-pdf" aria-label="View PDF">
                        <i class="fas fa-file-pdf"></i>
                    </a>
                ` : ''}
            </div>
        </div>
        <div class="paper-authors">${paper.authors}</div>
        <div class="paper-meta">
            <span><i class="fas fa-calendar"></i> ${paper.year}</span>
            <span><i class="fas fa-book"></i> ${paper.journal}</span>
            <span><i class="fas fa-database"></i> ${paper.source}</span>
        </div>
        <div class="paper-abstract">${paper.abstract}</div>
        ${paper.journal !== 'arXiv' ? `<div class="paper-journal">Published in: ${paper.journal}</div>` : ''}
    `;
    
    // Attach bookmark event listener
    const bookmarkBtn = card.querySelector('.btn-bookmark');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', () => toggleBookmark(paper.id, bookmarkBtn));
    }
    
    return card;
}

/**
 * Toggle bookmark
 */
function toggleBookmark(paperId, button) {
    if (appState.bookmarkedPapers.has(paperId)) {
        appState.bookmarkedPapers.delete(paperId);
        button.classList.remove('bookmarked');
    } else {
        appState.bookmarkedPapers.add(paperId);
        button.classList.add('bookmarked');
    }
    saveBookmarks();
}

/**
 * Apply filters
 */
function applyFilters() {
    const yearFilter = document.getElementById('yearFilter').value;
    const authorFilter = document.getElementById('authorFilter').value.toLowerCase();
    
    appState.filters.year = yearFilter;
    appState.filters.author = authorFilter;
    
    appState.filteredResults = appState.currentResults.filter(paper => {
        const yearMatch = !yearFilter || paper.year.toString() === yearFilter;
        const authorMatch = !authorFilter || paper.authors.toLowerCase().includes(authorFilter);
        return yearMatch && authorMatch;
    });
    
    // Apply sorting
    applySorting();
    
    // Reset pagination
    appState.currentPage = 0;
    
    // Display results
    displayResults();
}

/**
 * Apply sorting
 */
function applySorting() {
    if (appState.sortBy === 'latest') {
        appState.filteredResults.sort((a, b) => {
            const yearA = parseInt(a.year) || 0;
            const yearB = parseInt(b.year) || 0;
            return yearB - yearA;
        });
    } else {
        // Relevance sorting (default order from API)
        // Could be enhanced with relevance scoring
    }
}

/**
 * Set sort option
 */
function setSortOption(sortType) {
    appState.sortBy = sortType;
    
    // Update UI
    document.querySelectorAll('.sort-option').forEach(option => {
        option.classList.remove('active');
        if (option.dataset.sort === sortType) {
            option.classList.add('active');
        }
    });
    
    // Apply sorting
    applySorting();
    displayResults();
    
    // Close sort panel
    toggleSortPanel();
}

/**
 * Toggle filter panel
 */
function toggleFilterPanel() {
    const panel = document.getElementById('filterPanel');
    panel.classList.toggle('active');
    
    // Close sort panel if open
    const sortPanel = document.getElementById('sortPanel');
    if (sortPanel.classList.contains('active')) {
        sortPanel.classList.remove('active');
    }
}

/**
 * Toggle sort panel
 */
function toggleSortPanel() {
    const panel = document.getElementById('sortPanel');
    panel.classList.toggle('active');
    
    // Close filter panel if open
    const filterPanel = document.getElementById('filterPanel');
    if (filterPanel.classList.contains('active')) {
        filterPanel.classList.remove('active');
    }
}

/**
 * Toggle dark mode
 */
function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeIcon(newTheme === 'dark');
}

/**
 * Clear search
 */
function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('searchInput').focus();
}

/**
 * Back to search
 */
function backToSearch() {
    document.getElementById('heroSection').style.display = 'block';
    document.getElementById('browseSection').style.display = 'block';
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchInput').focus();
}

/**
 * Load more results
 */
function loadMoreResults() {
    appState.currentPage++;
    displayResults();
}

/**
 * Initialize year filter dropdown
 */
function initializeYearFilter() {
    const yearFilter = document.getElementById('yearFilter');
    const currentYear = new Date().getFullYear();
    
    // Add years from current year back to 2000
    for (let year = currentYear; year >= 2000; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearFilter.appendChild(option);
    }
}

/**
 * Show loading skeleton
 */
function showLoadingSkeleton() {
    document.getElementById('skeletonContainer').style.display = 'grid';
    document.getElementById('resultsContainer').innerHTML = '';
}

/**
 * Hide loading skeleton
 */
function hideLoadingSkeleton() {
    document.getElementById('skeletonContainer').style.display = 'none';
}

/**
 * Show no results message
 */
function showNoResults() {
    document.getElementById('noResults').style.display = 'block';
    document.getElementById('resultsContainer').innerHTML = '';
    document.getElementById('loadMoreBtn').style.display = 'none';
}

/**
 * Hide no results message
 */
function hideNoResults() {
    document.getElementById('noResults').style.display = 'none';
}

/**
 * Show error message
 */
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    errorText.textContent = message;
    errorDiv.style.display = 'block';
}

/**
 * Hide error message
 */
function hideError() {
    document.getElementById('errorMessage').style.display = 'none';
}

/**
 * Display browse papers
 */
function displayBrowsePapers() {
    const container = document.getElementById('browseResults');
    container.innerHTML = '';
    
    let papersToShow = appState.browsePapers;
    
    // Filter by topic if not 'all'
    if (appState.currentTopicFilter !== 'all') {
        papersToShow = papersToShow.filter(paper => paper.topic === appState.currentTopicFilter);
    }
    
    // Sort by year (latest first)
    papersToShow.sort((a, b) => b.year - a.year);
    
    papersToShow.forEach(paper => {
        const card = createBrowsePaperCard(paper);
        container.appendChild(card);
    });
}

/**
 * Create a browse paper card element
 */
function createBrowsePaperCard(paper) {
    const card = document.createElement('div');
    card.className = 'paper-card';
    card.dataset.paperId = paper.id;
    card.dataset.topic = paper.topic;
    
    const isBookmarked = appState.bookmarkedPapers.has(paper.id);
    
    // Topic badge colors
    const topicColors = {
        'cybersecurity': '#ea4335',
        'ai': '#4285f4',
        'ml': '#34a853',
        'blockchain': '#fbbc04',
        'cloud': '#9c27b0',
        'iot': '#00bcd4',
        'quantum': '#ff5722'
    };
    
    const topicColor = topicColors[paper.topic] || '#5f6368';
    
    card.innerHTML = `
        <div class="paper-topic" style="background-color: ${topicColor}">${paper.topic.toUpperCase()}</div>
        <div class="paper-header">
            <h3 class="paper-title">
                ${paper.url ? `<a href="${paper.url}" target="_blank" rel="noopener noreferrer">${paper.title}</a>` : paper.title}
            </h3>
            <div class="paper-actions">
                <button class="btn-bookmark ${isBookmarked ? 'bookmarked' : ''}" 
                        data-paper-id="${paper.id}"
                        aria-label="Bookmark paper">
                    <i class="fas fa-bookmark"></i>
                </button>
                ${paper.pdfUrl ? `
                    <a href="${paper.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn-pdf" aria-label="View PDF">
                        <i class="fas fa-file-pdf"></i>
                    </a>
                ` : ''}
            </div>
        </div>
        <div class="paper-authors">${paper.authors}</div>
        <div class="paper-meta">
            <span><i class="fas fa-calendar"></i> ${paper.year}</span>
            <span><i class="fas fa-book"></i> ${paper.journal}</span>
            <span><i class="fas fa-database"></i> ${paper.source}</span>
        </div>
        <div class="paper-abstract">${paper.abstract}</div>
        <div class="paper-journal">Published in: ${paper.journal}</div>
    `;
    
    // Attach bookmark event listener
    const bookmarkBtn = card.querySelector('.btn-bookmark');
    if (bookmarkBtn) {
        bookmarkBtn.addEventListener('click', () => toggleBookmark(paper.id, bookmarkBtn));
    }
    
    // Add click handler to view full details
    card.addEventListener('click', (e) => {
        // Don't trigger if clicking on links or buttons
        if (!e.target.closest('a') && !e.target.closest('button')) {
            viewPaperDetails(paper);
        }
    });
    
    return card;
}

/**
 * Filter papers by topic
 */
function filterByTopic(topic) {
    appState.currentTopicFilter = topic;
    
    // Update active filter button
    document.querySelectorAll('.filter-tag').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.topic === topic) {
            btn.classList.add('active');
        }
    });
    
    // Display filtered papers
    displayBrowsePapers();
}

/**
 * View paper details (can be expanded for modal view)
 */
function viewPaperDetails(paper) {
    // Scroll to top and show paper in results section
    document.getElementById('heroSection').style.display = 'none';
    document.getElementById('browseSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';
    
    // Set as current results
    appState.currentResults = [paper];
    appState.filteredResults = [paper];
    appState.currentPage = 0;
    
    // Display the paper
    displayResults();
    
    // Update results count
    document.getElementById('resultsCount').textContent = '1 result found';
}
