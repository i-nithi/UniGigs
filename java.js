/* ==========================================================================
   UniGigs - Single Page Application Engine & LocalStorage Manager
   ========================================================================== */

(function () {
    'use strict';

    // 1. DEFAULT MOCK DATA SEED
    const SEED_USERS = [
        {
            id: 'usr_1',
            regNo: '124003189',
            name: 'Nithyashri R',
            email: '124003189@sastra.ac.in',
            password: 'password123',
            dept: 'School of Computing, SASTRA',
            year: '3rd Year (Junior)',
            campus: 'SASTRA Deemed University, Thanjavur',
            bio: 'Undergrad student at SASTRA Deemed University, Thanjavur. Passionate about software engineering, UI design, academic help, and campus activities.',
            skills: ['Python & C++', 'Fast Delivery', 'Linear Algebra', 'Web Development'],
            preferredCategories: ['Printing', 'Academic Help', 'Technical Help'],
            preferredRewardMin: 150,
            preferredRewardMax: 1000,
            availability: 'Evenings & Weekends',
            preferredLocations: ['Central Library & Reading Hall', 'Tech Park & Computer Labs'],
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            walletBalance: 1200,
            pendingEscrow: 650,
            totalEarned: 4250,
            rating: 4.9,
            reviewCount: 18,
            completedGigsCount: 14,
            upiId: 'nithyashri@upi',
            isVerified: true
        },
        {
            id: 'usr_2',
            regNo: '124003250',
            name: 'Ananya Sen',
            email: '124003250@sastra.ac.in',
            password: 'password123',
            dept: 'Mathematics & Computing',
            year: '2nd Year',
            campus: 'SASTRA Deemed University, Thanjavur',
            bio: 'Math enthusiast at SASTRA. Love solving calculus problems, tutoring for mid-terms, and managing event logistics.',
            skills: ['Calculus & Algebra', 'Event Management', 'LaTeX Formatting'],
            preferredCategories: ['Academic Help', 'Events', 'Printing'],
            preferredRewardMin: 200,
            preferredRewardMax: 800,
            availability: 'Weekdays 4 PM - 9 PM',
            preferredLocations: ['Tech Park & Computer Labs', 'Science Block A'],
            avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
            walletBalance: 850,
            pendingEscrow: 450,
            totalEarned: 3100,
            rating: 4.9,
            reviewCount: 12,
            completedGigsCount: 9,
            upiId: 'ananya@upi',
            isVerified: true
        },
        {
            id: 'usr_3',
            regNo: '124003310',
            name: 'Vikram Verma',
            email: '124003310@sastra.ac.in',
            password: 'password123',
            dept: 'Electrical Engineering',
            year: '4th Year',
            campus: 'SASTRA Deemed University, Thanjavur',
            bio: 'Robotics enthusiast and tech troubleshooter. I help with hardware debugging, microcontrollers, and campus food pickups.',
            skills: ['Arduino & Hardware', 'Tech Repair', 'Quick Delivery'],
            preferredCategories: ['Technical Help', 'Food', 'Errands'],
            preferredRewardMin: 100,
            preferredRewardMax: 600,
            availability: 'Anytime / Flexible',
            preferredLocations: ['Hostel 4 / Block B', 'Main Gate / Off-Campus Delivery'],
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
            walletBalance: 400,
            pendingEscrow: 0,
            totalEarned: 5200,
            rating: 4.8,
            reviewCount: 22,
            completedGigsCount: 17,
            upiId: 'vikram@upi',
            isVerified: true
        },
        {
            id: 'usr_4',
            regNo: '124003420',
            name: 'Sneha Patel',
            email: '124003420@sastra.ac.in',
            password: 'password123',
            dept: 'Mechanical Engineering',
            year: '1st Year',
            campus: 'SASTRA Deemed University, Thanjavur',
            bio: 'Freshman student ready to help with library errands, printout pickups, and hostel deliveries.',
            skills: ['Campus Errands', 'Fast Runner', 'Note Taking'],
            preferredCategories: ['Delivery', 'Printing', 'Errands'],
            preferredRewardMin: 80,
            preferredRewardMax: 400,
            availability: 'Mornings & Breaks',
            preferredLocations: ['Central Library & Reading Hall', 'Main Gate / Off-Campus Delivery'],
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
            walletBalance: 150,
            pendingEscrow: 0,
            totalEarned: 1800,
            rating: 5.0,
            reviewCount: 6,
            completedGigsCount: 5,
            upiId: 'sneha@upi',
            isVerified: true
        }
    ];

    const SEED_GIGS = [
        {
            id: 'gig_1',
            title: 'Print & Spiral Bind 60-Page Machine Learning Lab Manual',
            category: 'Printing',
            description: 'Need someone to download PDF from Drive, print 60 double-sided pages in color, spiral bind it with a clear front cover, and drop it at Central Library desk.',
            reward: 220,
            location: 'Central Library & Reading Hall',
            deadline: '2026-08-30T15:00',
            postedBy: 'usr_1',
            assignedWorker: null,
            status: 'available', // available, accepted, in_progress, submitted, completed, cancelled
            submissionDetails: null,
            requirements: ['Access to high quality printer', 'Must finish before 3 PM'],
            requiredSkills: ['Printer Access', 'Fast Delivery', 'Document Binding'],
            estimatedDuration: '45 mins',
            createdAt: '2026-08-29T10:00:00Z',
            savedBy: ['usr_1']
        },
        {
            id: 'gig_2',
            title: 'Late Night Midnight Biryani & Chai Delivery to Hostel 4',
            category: 'Food',
            description: 'Pick up 2 plates of chicken biryani + 2 cups of hot masala chai from Canteen 2 near Main Gate and deliver to Hostel 4 Room 302.',
            reward: 180,
            location: 'Hostel 4 / Block B',
            deadline: '2026-08-29T23:30',
            postedBy: 'usr_3',
            assignedWorker: 'usr_1',
            status: 'in_progress',
            submissionDetails: null,
            requirements: ['Has bicycle/scooter preferred', 'Hot delivery'],
            requiredSkills: ['Fast Delivery', 'Campus Errands'],
            estimatedDuration: '30 mins',
            createdAt: '2026-08-29T21:00:00Z',
            savedBy: []
        },
        {
            id: 'gig_3',
            title: 'Linear Algebra & Matrix Quiz Prep Tutoring (2 Hours)',
            category: 'Academic Help',
            description: 'Looking for an A-grade student to explain Eigenvalues, Singular Value Decomposition (SVD), and Vector spaces before tomorrow mid-term quiz.',
            reward: 500,
            location: 'Tech Park & Computer Labs',
            deadline: '2026-08-30T18:00',
            postedBy: 'usr_1',
            assignedWorker: 'usr_2',
            status: 'submitted',
            submissionDetails: {
                notes: 'Completed 2.5 hour tutoring session in CS Lab 3. Covered SVD formulas and practice problem sheet.',
                link: 'https://drive.google.com/file/d/math_notes_sample'
            },
            requirements: ['Strong math grade', 'Patient tutor'],
            requiredSkills: ['Linear Algebra', 'Calculus & Algebra', 'Python & C++'],
            estimatedDuration: '2 hours',
            createdAt: '2026-08-28T14:00:00Z',
            savedBy: ['usr_2']
        },
        {
            id: 'gig_4',
            title: 'Hold Front-Row Seat at Main Auditorium for Tech Fest Keynote',
            category: 'Errands',
            description: 'Need someone to reach Auditorium 30 minutes early (at 4:30 PM) and save two seats in row B for the guest lecture.',
            reward: 250,
            location: 'Sports Complex & Gymnasium',
            deadline: '2026-08-30T16:30',
            postedBy: 'usr_2',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['Punctual student'],
            requiredSkills: ['Campus Errands', 'Fast Delivery'],
            estimatedDuration: '40 mins',
            createdAt: '2026-08-29T11:20:00Z',
            savedBy: []
        },
        {
            id: 'gig_5',
            title: 'DSLR Event Photography for IEEE Student Chapter Seminar',
            category: 'Events',
            description: 'Capture high-res photos during 2-hour evening seminar at Science Block A. Raw files delivered via Google Drive.',
            reward: 850,
            location: 'Science Block A',
            deadline: '2026-08-31T20:00',
            postedBy: 'usr_4',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['Own DSLR/Mirrorless camera', 'Basic Lightroom editing'],
            requiredSkills: ['DSLR Photography', 'Event Management'],
            estimatedDuration: '2.5 hours',
            createdAt: '2026-08-29T12:00:00Z',
            savedBy: ['usr_1']
        },
        {
            id: 'gig_6',
            title: 'Debug React Native Gradle Build Error on M2 Mac',
            category: 'Technical Help',
            description: 'Getting persistent Java home path and Gradle sync failed error while running android emulator. Need experienced dev for quick 30-min pair debugging.',
            reward: 450,
            location: 'Tech Park & Computer Labs',
            deadline: '2026-08-30T12:00',
            postedBy: 'usr_3',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['Mac OS & Android Studio experience'],
            requiredSkills: ['Web Development', 'Python & C++', 'Tech Repair'],
            estimatedDuration: '30 mins',
            createdAt: '2026-08-29T09:15:00Z',
            savedBy: []
        },
        {
            id: 'gig_7',
            title: 'Pick Up Amazon Courier Parcel from Main Campus Gate',
            category: 'Delivery',
            description: 'I am stuck in back-to-back lectures. Collect heavy box parcel from Security Desk at Main Gate and bring to Hostel 2 reception.',
            reward: 120,
            location: 'Main Gate / Off-Campus Delivery',
            deadline: '2026-08-30T17:00',
            postedBy: 'usr_2',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['ID card for security gate entry'],
            requiredSkills: ['Fast Delivery', 'Campus Errands'],
            estimatedDuration: '20 mins',
            createdAt: '2026-08-29T13:45:00Z',
            savedBy: []
        },
        {
            id: 'gig_8',
            title: 'Assemble & Move IKEA Study Table to Hostel 3 Room 204',
            category: 'Other',
            description: 'Help disassemble wooden study desk in Hostel 4 and carry it up 2 flights of stairs to Hostel 3 room.',
            reward: 300,
            location: 'Hostel 4 / Block B',
            deadline: '2026-08-27T19:00',
            postedBy: 'usr_2',
            assignedWorker: 'usr_1',
            status: 'completed',
            submissionDetails: {
                notes: 'Assembled study table cleanly in room 204. Checked desk stability.'
            },
            requirements: ['Physical lifting'],
            requiredSkills: ['Campus Errands', 'Physical Assembly'],
            estimatedDuration: '1 hour',
            createdAt: '2026-08-26T10:00:00Z',
            savedBy: []
        },
        {
            id: 'gig_9',
            title: 'Convert Handwritten Organic Chemistry Notes into Formatted PDF',
            category: 'Academic Help',
            description: 'Scan 15 handwritten pages of reaction mechanisms and type neat notes with formulas into Word/PDF document before tomorrow.',
            reward: 320,
            location: 'Science Block A',
            deadline: '2026-08-30T20:00',
            postedBy: 'usr_2',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['Neat formatting', 'Deliver PDF via Drive'],
            requiredSkills: ['LaTeX Formatting', 'Fast Delivery', 'Linear Algebra'],
            estimatedDuration: '1.5 hours',
            createdAt: '2026-08-29T14:30:00Z',
            savedBy: ['usr_1']
        },
        {
            id: 'gig_10',
            title: 'Pick Up Lab Coat & Safety Goggles from Chemistry Store',
            category: 'Errands',
            description: 'Collect reserved lab coat size L and safety goggles from Department Store near Science Block and hand over at Lab 2 entrance.',
            reward: 150,
            location: 'Science Block A',
            deadline: '2026-08-30T14:00',
            postedBy: 'usr_4',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['Punctual delivery before 2 PM lab'],
            requiredSkills: ['Campus Errands', 'Fast Delivery'],
            estimatedDuration: '25 mins',
            createdAt: '2026-08-29T11:00:00Z',
            savedBy: []
        },
        {
            id: 'gig_11',
            title: 'Canteen Fresh Fruit Juice & Sandwich Delivery to CS Lab 3',
            category: 'Food',
            description: 'Need 2 Mango Smoothies + 2 Grilled Cheese Sandwiches picked up from Canopy Cafe and delivered to Tech Park CS Lab 3.',
            reward: 160,
            location: 'Tech Park & Computer Labs',
            deadline: '2026-08-30T16:00',
            postedBy: 'usr_3',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['Deliver hot/fresh'],
            requiredSkills: ['Fast Delivery', 'Campus Errands'],
            estimatedDuration: '20 mins',
            createdAt: '2026-08-29T15:10:00Z',
            savedBy: []
        },
        {
            id: 'gig_12',
            title: 'Color Print & Staples for 40-Page Mini-Project Report',
            category: 'Printing',
            description: 'Print 40 double-sided color pages of software design documentation, staple top left corner, and drop off at Central Library.',
            reward: 190,
            location: 'Central Library & Reading Hall',
            deadline: '2026-08-30T17:30',
            postedBy: 'usr_2',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['High quality color print'],
            requiredSkills: ['Printer Access', 'Fast Delivery'],
            estimatedDuration: '30 mins',
            createdAt: '2026-08-29T12:45:00Z',
            savedBy: []
        },
        {
            id: 'gig_13',
            title: 'Help Fix HTML/CSS Layout Alignment on React Portfolio Web Page',
            category: 'Technical Help',
            description: 'Experiencing flexbox overlapping issues on mobile viewport in my personal portfolio website. Need 45 mins guidance from a web dev.',
            reward: 380,
            location: 'Tech Park & Computer Labs',
            deadline: '2026-08-30T21:00',
            postedBy: 'usr_4',
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: ['Experience with CSS Flexbox & Grid'],
            requiredSkills: ['Web Development', 'Python & C++'],
            estimatedDuration: '45 mins',
            createdAt: '2026-08-29T16:00:00Z',
            savedBy: ['usr_1']
        }
    ];

    const SEED_MESSAGES = [
        {
            id: 'msg_1',
            convoId: 'convo_1',
            gigId: 'gig_2',
            senderId: 'usr_3',
            receiverId: 'usr_1',
            text: 'Hey Nithyashri! Did you manage to get the biryani from Canteen 2?',
            timestamp: '2026-08-29T21:10:00Z',
            isRead: true
        },
        {
            id: 'msg_2',
            convoId: 'convo_1',
            gigId: 'gig_2',
            senderId: 'usr_1',
            receiverId: 'usr_3',
            text: 'Yes Vikram! Just picked up hot biryani and chai. Reaching Hostel 4 in 5 minutes!',
            timestamp: '2026-08-29T21:12:00Z',
            isRead: true
        }
    ];

    const SEED_NOTIFICATIONS = [
        {
            id: 'notif_1',
            userId: 'usr_1',
            type: 'gig',
            title: 'Work Submitted for Review',
            message: 'Ananya Sen submitted work proof for "Linear Algebra Tutoring". Please review and confirm completion.',
            timestamp: '15 mins ago',
            isRead: false,
            link: 'my-gigs'
        },
        {
            id: 'notif_2',
            userId: 'usr_1',
            type: 'payment',
            title: 'Escrow Payout Received ₹300',
            message: 'Payout of ₹300 released to your wallet for completing "Assemble & Move IKEA Study Table".',
            timestamp: '2 hours ago',
            isRead: true,
            link: 'payments'
        },
        {
            id: 'notif_3',
            userId: 'usr_1',
            type: 'message',
            title: 'New message from Vikram Verma',
            message: 'Reaching Hostel 4 in 5 minutes!',
            timestamp: '1 hour ago',
            isRead: false,
            link: 'messages'
        }
    ];

    const SEED_TRANSACTIONS = [
        { id: 'TXN-9021', date: '29 Aug 2026, 09:30 PM', desc: 'Escrow Reserve for Midnight Biryani', type: 'Escrow Hold', amount: -180, status: 'Locked in Escrow' },
        { id: 'TXN-8814', date: '28 Aug 2026, 04:15 PM', desc: 'Earnings for IKEA Desk Assembly', type: 'Earnings', amount: 300, status: 'Completed' },
        { id: 'TXN-7610', date: '27 Aug 2026, 11:00 AM', desc: 'UPI Deposit via GPay', type: 'Deposits', amount: 1000, status: 'Completed' }
    ];

    const SEED_REVIEWS = [
        {
            id: 'rev_1',
            targetUserId: 'usr_1',
            reviewerName: 'Ananya Sen',
            reviewerAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
            rating: 5,
            date: '28 Aug 2026',
            text: 'Nithyashri was extremely punctual and handled moving the heavy study table carefully. Highly recommended worker!'
        },
        {
            id: 'rev_2',
            targetUserId: 'usr_1',
            reviewerName: 'Sneha Patel',
            reviewerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
            rating: 5,
            date: '25 Aug 2026',
            text: 'Helped debug my Python assignment in less than 20 minutes. Explained every line clearly.'
        }
    ];

    const SEED_APPLICATIONS = [
        {
            id: 'app_1',
            gigId: 'gig_1',
            applicantId: 'usr_2',
            message: 'I am available right now and have access to a high-speed color printer in Hostel 3. I can print, spiral bind with a clear cover, and deliver to Central Library desk by 2 PM.',
            estimatedTime: '1 hour',
            skillsNote: 'Printer Access, Fast Delivery',
            status: 'pending',
            createdAt: '2026-08-29T10:30:00Z'
        },
        {
            id: 'app_2',
            gigId: 'gig_1',
            applicantId: 'usr_3',
            message: 'I have lectures near Tech Park library lab. Can pick up PDF, print 60 pages in high quality, and drop off directly at library.',
            estimatedTime: '45 mins',
            skillsNote: 'Fast Delivery, Campus Errands',
            status: 'pending',
            createdAt: '2026-08-29T11:00:00Z'
        },
        {
            id: 'app_3',
            gigId: 'gig_5',
            applicantId: 'usr_1',
            message: 'I have a Sony A7III Mirrorless camera with prime lenses. I cover IEEE & TEDx events at SASTRA regularly. Raw files + Lightroom touchups included.',
            estimatedTime: '2 hours',
            skillsNote: 'DSLR Photography, Event Management',
            status: 'pending',
            createdAt: '2026-08-29T12:15:00Z'
        }
    ];

    function calculateTrustScore(user) {
        if (!user) return 85;
        const ratingScore = Math.round((user.rating || 4.8) * 15);
        const gigsScore = Math.min(15, (user.completedGigsCount || 5) * 1.2);
        const verifiedBonus = user.isVerified ? 10 : 0;
        return Math.min(99, Math.max(78, Math.round(ratingScore + gigsScore + verifiedBonus)));
    }

    // 2. STATE MANAGER
    let state = {
        currentUser: null,
        users: [],
        gigs: [],
        applications: [],
        messages: [],
        notifications: [],
        transactions: [],
        reviews: [],
        currentView: 'dashboard',
        selectedCategory: 'all',
        searchQuery: '',
        sortBy: 'newest',
        rewardRangeMax: 2000,
        locationFilter: 'all',
        statusFilter: 'available',
        activeConvoId: 'convo_1',
        activeMyGigsTab: 'posted',
        activeProfileTab: 'overview',
        savedGigIds: [],
        postRequirements: [],
        chatSearchQuery: ''
    };

    function normalizeGigStatus(status) {
        const s = String(status || '').toLowerCase();
        if (s === 'open' || s === 'applications_open' || s === 'available') return 'available';
        if (s === 'worker_selected' || s === 'accepted') return 'accepted';
        if (s === 'work_submitted' || s === 'submitted') return 'submitted';
        if (s === 'in_progress') return 'in_progress';
        if (s === 'completed') return 'completed';
        if (s === 'cancelled') return 'cancelled';
        return s;
    }

    // 3. PERSISTENCE LAYER
    function loadState() {
        const storedUsers = localStorage.getItem('unigigs_users');
        const storedGigs = localStorage.getItem('unigigs_gigs');
        const storedApps = localStorage.getItem('unigigs_applications');
        const storedMsgs = localStorage.getItem('unigigs_messages');
        const storedNotifs = localStorage.getItem('unigigs_notifications');
        const storedTxns = localStorage.getItem('unigigs_transactions');
        const storedReviews = localStorage.getItem('unigigs_reviews');
        const storedCurrUser = localStorage.getItem('unigigs_currentUser');

        if (!storedUsers || !storedGigs) {
            // Seed initial data
            localStorage.setItem('unigigs_users', JSON.stringify(SEED_USERS));
            localStorage.setItem('unigigs_gigs', JSON.stringify(SEED_GIGS));
            localStorage.setItem('unigigs_applications', JSON.stringify(SEED_APPLICATIONS));
            localStorage.setItem('unigigs_messages', JSON.stringify(SEED_MESSAGES));
            localStorage.setItem('unigigs_notifications', JSON.stringify(SEED_NOTIFICATIONS));
            localStorage.setItem('unigigs_transactions', JSON.stringify(SEED_TRANSACTIONS));
            localStorage.setItem('unigigs_reviews', JSON.stringify(SEED_REVIEWS));
            localStorage.setItem('unigigs_currentUser', JSON.stringify(SEED_USERS[0]));

            state.users = SEED_USERS;
            state.gigs = SEED_GIGS;
            state.applications = SEED_APPLICATIONS;
            state.messages = SEED_MESSAGES;
            state.notifications = SEED_NOTIFICATIONS;
            state.transactions = SEED_TRANSACTIONS;
            state.reviews = SEED_REVIEWS;
            state.currentUser = SEED_USERS[0];
        } else {
            state.users = JSON.parse(storedUsers);
            state.gigs = JSON.parse(storedGigs);
            state.applications = JSON.parse(storedApps || JSON.stringify(SEED_APPLICATIONS));
            state.messages = JSON.parse(storedMsgs || '[]');
            state.notifications = JSON.parse(storedNotifs || '[]');
            state.transactions = JSON.parse(storedTxns || '[]');
            state.reviews = JSON.parse(storedReviews || '[]');
            state.currentUser = storedCurrUser ? JSON.parse(storedCurrUser) : state.users[0];
        }

        // Auto-migrate cached state to SASTRA University & Nithyashri R
        if (state.currentUser && (state.currentUser.id === 'usr_1' || !state.currentUser.regNo || state.currentUser.email === 'regno@sastra.ac.in')) {
            state.currentUser.regNo = '124003189';
            state.currentUser.name = 'Nithyashri R';
            state.currentUser.email = '124003189@sastra.ac.in';
            state.currentUser.campus = 'SASTRA Deemed University, Thanjavur';
            state.currentUser.dept = 'School of Computing, SASTRA';
            state.currentUser.upiId = 'nithyashri@upi';
            state.currentUser.bio = 'Undergrad student at SASTRA Deemed University, Thanjavur. Passionate about software engineering, UI design, academic help, and campus activities.';
        }
        if (state.users && state.users.length > 0) {
            state.users.forEach(u => {
                u.campus = 'SASTRA Deemed University, Thanjavur';
                if (u.id === 'usr_1') {
                    u.regNo = '124003189';
                    u.name = 'Nithyashri R';
                    u.email = '124003189@sastra.ac.in';
                    u.dept = 'School of Computing, SASTRA';
                    u.upiId = 'nithyashri@upi';
                } else if (u.id === 'usr_2') {
                    u.regNo = '124003250';
                    u.email = '124003250@sastra.ac.in';
                } else if (u.id === 'usr_3') {
                    u.regNo = '124003310';
                    u.email = '124003310@sastra.ac.in';
                } else if (u.id === 'usr_4') {
                    u.regNo = '124003420';
                    u.email = '124003420@sastra.ac.in';
                } else if (!u.regNo && u.email) {
                    const extracted = extractRegNo(u.email);
                    u.regNo = extracted;
                    u.email = `${extracted}@sastra.ac.in`.toLowerCase();
                }
            });
        }
        saveState();

        // Initialize saved gigs
        state.savedGigIds = state.gigs.filter(g => g.savedBy && g.savedBy.includes(state.currentUser?.id)).map(g => g.id);
    }

    function saveState() {
        localStorage.setItem('unigigs_users', JSON.stringify(state.users));
        localStorage.setItem('unigigs_gigs', JSON.stringify(state.gigs));
        localStorage.setItem('unigigs_applications', JSON.stringify(state.applications));
        localStorage.setItem('unigigs_messages', JSON.stringify(state.messages));
        localStorage.setItem('unigigs_notifications', JSON.stringify(state.notifications));
        localStorage.setItem('unigigs_transactions', JSON.stringify(state.transactions));
        localStorage.setItem('unigigs_reviews', JSON.stringify(state.reviews));
        if (state.currentUser) {
            localStorage.setItem('unigigs_currentUser', JSON.stringify(state.currentUser));
        }
    }

    // 3.5 MOBILE SIDEBAR TOGGLE ENGINE
    function toggleMobileSidebar(forceState) {
        const sidebar = document.getElementById('app-sidebar');
        const overlay = document.getElementById('sidebar-overlay');
        const toggleBtn = document.getElementById('sidebar-toggle-btn');
        if (!sidebar) return;

        const isOpen = typeof forceState === 'boolean' ? forceState : !sidebar.classList.contains('open');
        if (isOpen) {
            sidebar.classList.add('open');
            if (overlay) overlay.classList.remove('hidden');
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
        } else {
            sidebar.classList.remove('open');
            if (overlay) overlay.classList.add('hidden');
            if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
        }
    }
    window.toggleMobileSidebar = toggleMobileSidebar;

    // 4. ROUTER & VIEW SWITCHER
    function switchView(targetViewId) {
        if (targetViewId !== 'auth' && !state.currentUser) {
            targetViewId = 'auth';
        }
        state.currentView = targetViewId;

        // Toggle auth-mode layout (hides sidebar/search/bottom nav on auth screen)
        document.body.classList.toggle('auth-mode', targetViewId === 'auth' || !state.currentUser);

        // Hide all views
        document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));

        // If target is auth, check or show auth
        if (targetViewId === 'auth') {
            document.getElementById('auth-view')?.classList.remove('hidden');
            updateHeaderUI();
            return;
        }

        const targetEl = document.getElementById(`${targetViewId}-view`);
        if (targetEl) {
            targetEl.classList.remove('hidden');
        } else {
            document.getElementById('dashboard-view')?.classList.remove('hidden');
        }

        // Update active nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.getAttribute('data-target') === targetViewId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Trigger view specific renders
        renderApp();
        if (typeof window.scrollTo === 'function') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    // 5. RENDER APP ENGINE
    function renderApp() {
        updateHeaderUI();
        updateSidebarBadges();

        switch (state.currentView) {
            case 'dashboard':
                renderDashboard();
                break;
            case 'marketplace':
                renderMarketplace();
                break;
            case 'post-gig':
                renderPostGigForm();
                break;
            case 'my-gigs':
                renderMyGigs();
                break;
            case 'messages':
                renderMessages();
                break;
            case 'payments':
                renderPayments();
                break;
            case 'notifications':
                renderNotifications();
                break;
            case 'profile':
                renderProfile();
                break;
        }
    }

    function updateHeaderUI() {
        const userControls = document.getElementById('user-controls');
        const authButtons = document.getElementById('auth-buttons');

        if (state.currentUser) {
            if (userControls) userControls.classList.remove('hidden');
            if (authButtons) authButtons.classList.add('hidden');
            document.querySelectorAll('.logged-in-only').forEach(el => el.classList.remove('hidden'));
            document.querySelectorAll('.logged-out-only').forEach(el => el.classList.add('hidden'));

            const walletEl = document.getElementById('header-wallet-amount');
            if (walletEl) walletEl.textContent = `₹${state.currentUser.walletBalance}`;

            const headerAvatar = document.getElementById('header-user-avatar');
            if (headerAvatar) {
                headerAvatar.textContent = getInitials(state.currentUser.name);
            }
            const nameEl = document.getElementById('dropdown-user-name');
            if (nameEl) nameEl.textContent = state.currentUser.name;
            const emailEl = document.getElementById('dropdown-user-email');
            if (emailEl) emailEl.textContent = state.currentUser.email;

            // Notification dot badge
            const unreadNotifs = state.notifications.filter(n => n.userId === state.currentUser.id && !n.isRead).length;
            const notifDot = document.getElementById('header-notif-badge');
            if (notifDot) {
                if (unreadNotifs > 0) notifDot.classList.remove('hidden');
                else notifDot.classList.add('hidden');
            }

            // Message unread badge
            const unreadMsgs = state.messages.filter(m => m.receiverId === state.currentUser.id && !m.isRead).length;
            const msgDot = document.getElementById('header-msg-badge');
            if (msgDot) {
                if (unreadMsgs > 0) msgDot.classList.remove('hidden');
                else msgDot.classList.add('hidden');
            }
        } else {
            if (userControls) userControls.classList.add('hidden');
            if (authButtons) authButtons.classList.remove('hidden');
            document.querySelectorAll('.logged-in-only').forEach(el => el.classList.add('hidden'));
            document.querySelectorAll('.logged-out-only').forEach(el => el.classList.remove('hidden'));
        }
    }

    function updateSidebarBadges() {
        const availGigs = state.gigs.filter(g => g.status === 'available').length;
        const marketBadge = document.getElementById('marketplace-total-badge');
        if (marketBadge) marketBadge.textContent = availGigs;

        if (state.currentUser) {
            const myCount = state.gigs.filter(g => g.postedBy === state.currentUser.id || g.assignedWorker === state.currentUser.id).length;
            const myBadge = document.getElementById('mygigs-count-badge');
            if (myBadge) myBadge.textContent = myCount;

            const unreadMsgs = state.messages.filter(m => m.receiverId === state.currentUser.id && !m.isRead).length;
            const msgBadge = document.getElementById('messages-count-badge');
            if (msgBadge) msgBadge.textContent = unreadMsgs;

            const unreadNotifs = state.notifications.filter(n => n.userId === state.currentUser.id && !n.isRead).length;
            const notifBadge = document.getElementById('notif-count-badge');
            if (notifBadge) notifBadge.textContent = unreadNotifs;
        }
    }

    // 2.5 SMART GIG MATCHING ALGORITHM ENGINE (100 Points Total)
    function calculateGigMatchScore(user, gig) {
        if (!user || !gig) return { score: 75, reason: 'Matches your campus profile', matchedSkills: [] };

        const userSkills = (user.skills || []).map(s => s.toLowerCase().trim());
        const gigSkills = (gig.requiredSkills || []).map(s => s.toLowerCase().trim());

        // 1. Skill Overlap (40%)
        let skillScore = 0;
        const matchedSkills = [];
        if (gigSkills.length > 0) {
            gigSkills.forEach(req => {
                const hasMatch = userSkills.some(userSkill =>
                    userSkill.includes(req) || req.includes(userSkill) ||
                    (userSkill.includes('c++') && req.includes('c++')) ||
                    (userSkill.includes('python') && req.includes('python')) ||
                    (userSkill.includes('delivery') && req.includes('delivery')) ||
                    (userSkill.includes('algebra') && req.includes('algebra')) ||
                    (userSkill.includes('errand') && req.includes('errand'))
                );
                if (hasMatch) matchedSkills.push(req);
            });
            const ratio = matchedSkills.length / Math.max(1, gigSkills.length);
            skillScore = Math.min(40, Math.round(ratio * 40));
        } else {
            skillScore = 20; // Default baseline score
        }

        // 2. Category Preference (20%)
        let categoryScore = 5;
        const prefCats = (user.preferredCategories || ['Printing', 'Academic Help', 'Technical Help', 'Food', 'Errands']).map(c => c.toLowerCase());
        if (prefCats.some(c => c === gig.category.toLowerCase())) {
            categoryScore = 20;
        } else if (gig.postedBy !== user.id) {
            categoryScore = 12;
        }

        // 3. Reward Preference (15%)
        let rewardScore = 5;
        const minRew = user.preferredRewardMin || 100;
        const maxRew = user.preferredRewardMax || 1200;
        if (gig.reward >= minRew && gig.reward <= maxRew) {
            rewardScore = 15;
        } else if (gig.reward >= minRew * 0.7 && gig.reward <= maxRew * 1.3) {
            rewardScore = 10;
        }

        // 4. Availability Compatibility (15%)
        let availabilityScore = 15; // Student schedule matches deadline timeframe

        // 5. Location Compatibility (10%)
        let locationScore = 5;
        const prefLocs = (user.preferredLocations || ['Central Library & Reading Hall', 'Tech Park & Computer Labs', 'Hostel 4 / Block B']).map(l => l.toLowerCase());
        if (prefLocs.some(l => gig.location.toLowerCase().includes(l) || l.includes(gig.location.toLowerCase()))) {
            locationScore = 10;
        }

        const totalScore = Math.min(99, Math.max(65, skillScore + categoryScore + rewardScore + availabilityScore + locationScore));

        // Generate Human-Readable Reason
        let reason = '';
        if (matchedSkills.length > 0) {
            const skillName = matchedSkills[0].split(' ')[0];
            const upperSkill = skillName.charAt(0).toUpperCase() + skillName.slice(1);
            reason = `Matches your ${upperSkill} skills and preferred reward range`;
        } else if (categoryScore === 20) {
            reason = `Matches your preferred ${gig.category} category and campus location`;
        } else if (gig.reward >= 400) {
            reason = `High payout (₹${gig.reward}) matching your target reward preferences`;
        } else {
            reason = `Fits your campus location and schedule availability`;
        }

        return {
            score: totalScore,
            reason: reason,
            matchedSkills: matchedSkills
        };
    }

    // 6. DASHBOARD RENDER
    function renderDashboard() {
        if (!state.currentUser) return;

        const user = state.currentUser;
        const hour = new Date().getHours();
        let greetingTime = "Good evening";
        if (hour < 12) greetingTime = "Good morning";
        else if (hour < 17) greetingTime = "Good afternoon";

        const firstName = user.name.split(' ')[0];
        const greetingElem = document.getElementById('dash-greeting-text');
        if (greetingElem) greetingElem.textContent = `${greetingTime}, ${firstName} 👋`;

        const dateEl = document.getElementById('dash-current-date');
        if (dateEl) {
            dateEl.textContent = new Date().toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
        }

        // Calculate potential earnings from available gigs
        const availableGigs = state.gigs.filter(g => normalizeGigStatus(g.status) === 'available' && g.postedBy !== user.id);
        const potentialEarnings = availableGigs.reduce((sum, g) => sum + g.reward, 0);
        const potentialElem = document.getElementById('dash-potential-earnings');
        if (potentialElem) potentialElem.textContent = `₹${potentialEarnings.toLocaleString()}`;

        const totalEarningsEl = document.getElementById('dash-total-earnings');
        if (totalEarningsEl) totalEarningsEl.textContent = `₹${Number(user.totalEarned || 0).toLocaleString()}`;

        const cardWalletBalEl = document.getElementById('dash-card-wallet-bal');
        if (cardWalletBalEl) cardWalletBalEl.textContent = `₹${user.walletBalance}`;

        const completedCountEl = document.getElementById('dash-completed-count');
        if (completedCountEl) completedCountEl.textContent = user.completedGigsCount;

        const pendingPayoutsEl = document.getElementById('dash-pending-payouts');
        if (pendingPayoutsEl) pendingPayoutsEl.textContent = `₹${user.pendingEscrow}`;

        // Active gigs where current user is poster or worker
        const activeGigs = state.gigs.filter(g =>
            (g.postedBy === user.id || g.assignedWorker === user.id) &&
            ['accepted', 'in_progress', 'submitted'].includes(normalizeGigStatus(g.status))
        );

        const activeGigsCountEl = document.getElementById('dash-active-gigs-count');
        if (activeGigsCountEl) activeGigsCountEl.textContent = activeGigs.length;

        const activeCountTextEl = document.getElementById('dash-active-count-text');
        if (activeCountTextEl) activeCountTextEl.textContent = `${activeGigs.length} active gig${activeGigs.length === 1 ? '' : 's'}`;

        // Sync right-column profile summary & activity widgets
        const trustScore = user.trustScore || calculateTrustScore(user);
        const dashAvatar = document.getElementById('dash-profile-avatar');
        if (dashAvatar && user.avatar) dashAvatar.src = user.avatar;
        const dashName = document.getElementById('dash-profile-name');
        if (dashName) {
            dashName.innerHTML = `${escapeHTML(user.name)} ${user.isVerified ? '<i class="ri-checkbox-circle-fill text-success"></i>' : ''}`;
        }
        const dashDept = document.getElementById('dash-profile-dept');
        if (dashDept) dashDept.textContent = `${user.dept || 'SASTRA Student'} • ${user.year || 'Undergrad'}`;
        const dashTrust = document.getElementById('dash-profile-trust');
        if (dashTrust) dashTrust.textContent = `${trustScore}/100`;
        const dashTrustBar = document.getElementById('dash-profile-trust-bar');
        if (dashTrustBar) dashTrustBar.style.width = `${trustScore}%`;
        const dashRating = document.getElementById('dash-profile-rating');
        if (dashRating) dashRating.innerHTML = `⭐ <strong>${user.rating || 4.9}</strong> (${user.reviewCount || 0} reviews)`;

        const myAppsCount = state.applications.filter(a => a.applicantId === user.id && a.status !== 'withdrawn').length;
        const sideActiveEl = document.getElementById('side-active-count');
        if (sideActiveEl) sideActiveEl.textContent = activeGigs.length;
        const sideAppsEl = document.getElementById('side-apps-count');
        if (sideAppsEl) sideAppsEl.textContent = myAppsCount;
        const sideCompletedEl = document.getElementById('side-completed-count');
        if (sideCompletedEl) sideCompletedEl.textContent = user.completedGigsCount || 0;
        const sideEarnedEl = document.getElementById('side-total-earned');
        if (sideEarnedEl) sideEarnedEl.textContent = `₹${Number(user.totalEarned || 0).toLocaleString()}`;

        const completedNum = user.completedGigsCount || 0;
        const nextTarget = Math.max(20, Math.ceil((completedNum + 1) / 10) * 10);
        const remainingGigs = Math.max(0, nextTarget - completedNum);
        const milestonePct = Math.min(100, Math.round((completedNum / nextTarget) * 100));
        const mText = document.getElementById('side-milestone-text');
        if (mText) {
            mText.textContent = remainingGigs === 0
                ? 'Milestone unlocked! ⭐ Super Contributor'
                : `Complete ${remainingGigs} more gig${remainingGigs === 1 ? '' : 's'} to reach ⭐ Super Contributor`;
        }
        const mFill = document.getElementById('side-milestone-fill');
        if (mFill) mFill.style.width = `${milestonePct}%`;
        const mProg = document.getElementById('side-milestone-progress');
        if (mProg) mProg.textContent = `${completedNum} / ${nextTarget}`;

        const activeContainer = document.getElementById('dash-active-gigs-container');
        if (activeContainer) {
            if (activeGigs.length === 0) {
                activeContainer.innerHTML = `
                    <div class="empty-state-sm text-center py-4">
                        <p class="text-muted">You have no active gigs in progress right now.</p>
                        <a href="#marketplace" class="btn btn-sm btn-outline mt-2 nav-link" data-target="marketplace">Find a Gig to Earn</a>
                    </div>
                `;
            } else {
                activeContainer.innerHTML = activeGigs.map(g => createActiveGigCardHTML(g)).join('');
            }
        }

        // Render Best Matches Section
        renderBestMatchesSection();

        // Recommended Gigs
        const recommended = state.gigs.filter(g => g.status === 'available' && g.postedBy !== user.id).slice(0, 3);
        const recContainer = document.getElementById('dash-recommended-gigs');
        if (recContainer) {
            recContainer.innerHTML = recommended.map(g => createMiniGigCardHTML(g)).join('');
        }

        // Recent Notifications Widget
        const notifWidget = document.getElementById('dash-notif-widget');
        if (notifWidget) {
            const userNotifs = state.notifications.filter(n => n.userId === user.id).slice(0, 3);
            if (userNotifs.length === 0) {
                notifWidget.innerHTML = `<p class="text-muted text-center py-2" style="font-size:0.85rem">No recent notifications</p>`;
            } else {
                notifWidget.innerHTML = userNotifs.map(n => `
                    <div class="notif-item-sm ${!n.isRead ? 'unread' : ''}" onclick="window.UniGigs.switchView('${n.link}')">
                        <i class="ri-notification-badge-line text-primary"></i>
                        <div>
                            <strong>${escapeHTML(n.title)}</strong>
                            <p>${escapeHTML(n.message)}</p>
                        </div>
                    </div>
                `).join('');
            }
        }

        // Top Campus Workers
        const topWorkers = state.users.slice(0, 3);
        const topContainer = document.getElementById('dash-top-workers');
        if (topContainer) {
            topContainer.innerHTML = topWorkers.map(w => `
                <div class="top-worker-card">
                    <img src="${w.avatar}" alt="${w.name}">
                    <div class="worker-meta">
                        <strong>${escapeHTML(w.name)}</strong>
                        <span class="text-muted">${escapeHTML(w.dept)}</span>
                        <span class="rating">★ ${w.rating} (${w.reviewCount} reviews)</span>
                    </div>
                </div>
            `).join('');
        }

        bindCardEvents();
    }

    function renderBestMatchesSection() {
        if (!state.currentUser) return;
        const container = document.getElementById('dash-best-matches-container');
        if (!container) return;

        const availableGigs = state.gigs.filter(g => g.status === 'available' && g.postedBy !== state.currentUser.id);

        if (availableGigs.length === 0) {
            container.innerHTML = `
                <div class="empty-state-sm text-center py-4">
                    <p class="text-muted">No open campus gigs to match right now. Check back soon!</p>
                </div>
            `;
            return;
        }

        // Calculate Match info for each available gig
        const matchedList = availableGigs.map(gig => {
            const matchInfo = calculateGigMatchScore(state.currentUser, gig);
            return { gig, matchInfo };
        });

        // Sort matched list based on user preference dropdown (dash-match-sort)
        const sortVal = document.getElementById('dash-match-sort')?.value || 'best-match';
        if (sortVal === 'best-match') {
            matchedList.sort((a, b) => b.matchInfo.score - a.matchInfo.score);
        } else if (sortVal === 'highest-pay') {
            matchedList.sort((a, b) => b.gig.reward - a.gig.reward);
        } else if (sortVal === 'nearest') {
            matchedList.sort((a, b) => {
                const userLocs = (state.currentUser.preferredLocations || []).join(' ').toLowerCase();
                const aMatch = userLocs.includes(a.gig.location.toLowerCase()) ? 1 : 0;
                const bMatch = userLocs.includes(b.gig.location.toLowerCase()) ? 1 : 0;
                return bMatch - aMatch;
            });
        } else if (sortVal === 'newest') {
            matchedList.sort((a, b) => new Date(b.gig.createdAt) - new Date(a.gig.createdAt));
        }

        // Display top 3 to 5 matched gigs
        const topMatches = matchedList.slice(0, 4);

        container.innerHTML = topMatches.map(item => createMatchedGigCardHTML(item.gig, item.matchInfo)).join('');
    }

    function createMatchedGigCardHTML(gig, matchInfo) {
        const skillsList = (gig.requiredSkills && gig.requiredSkills.length > 0)
            ? gig.requiredSkills
            : ['Campus Task', 'Fast Delivery'];

        return `
            <div class="gig-card matched-gig-card" data-gig-id="${gig.id}">
                <div class="gig-card-header mb-2">
                    <span class="badge badge-primary"><i class="ri-sparkles-fill"></i> ${matchInfo.score}% Match</span>
                    <span class="gig-cat-badge"><i class="ri-user-3-line"></i> ${escapeHTML(gig.category)}</span>
                </div>

                <h4 class="gig-card-title">${escapeHTML(gig.title)}</h4>
                <p class="gig-card-desc mb-2" style="font-size:0.82rem">${escapeHTML(gig.description)}</p>

                <div class="d-flex align-items-center gap-3 my-2" style="font-size:0.85rem">
                    <span class="gig-reward-amount" style="font-size:1.2rem">₹${gig.reward}</span>
                    <span class="text-muted"><i class="ri-time-line"></i> ${escapeHTML(gig.estimatedDuration || '2 hours')}</span>
                    <span class="text-muted"><i class="ri-map-pin-line"></i> ${escapeHTML(gig.location)}</span>
                </div>

                <div class="required-skills-tags my-2">
                    ${skillsList.map(s => `<span class="skill-tag-sm">${escapeHTML(s)}</span>`).join('')}
                </div>

                <button class="btn btn-sm btn-primary btn-block btn-view-details mt-2" data-gig-id="${gig.id}">
                    <i class="ri-eye-line"></i> View Gig
                </button>
            </div>
        `;
    }

    function createActiveGigCardHTML(gig) {
        const isPoster = gig.postedBy === state.currentUser.id;
        const statusBadge = getStatusBadge(gig.status);
        return `
            <div class="gig-card active-gig-item" data-gig-id="${gig.id}">
                <div class="gig-card-header">
                    <span class="gig-cat-badge">${escapeHTML(gig.category)}</span>
                    ${statusBadge}
                </div>
                <h4 class="gig-card-title">${escapeHTML(gig.title)}</h4>
                <div class="gig-meta-tags">
                    <span class="meta-pill"><i class="ri-map-pin-line"></i> ${escapeHTML(gig.location)}</span>
                    <span class="meta-pill"><i class="ri-user-follow-line"></i> ${isPoster ? 'Role: Poster' : 'Role: Worker'}</span>
                </div>
                <div class="gig-card-footer">
                    <span class="gig-reward-amount">₹${gig.reward}</span>
                    <button class="btn btn-sm btn-primary btn-view-details" data-gig-id="${gig.id}">Manage Gig</button>
                </div>
            </div>
        `;
    }

    function createMiniGigCardHTML(gig) {
        return `
            <div class="gig-card mini-card" data-gig-id="${gig.id}">
                <div class="gig-card-header">
                    <span class="gig-cat-badge">${escapeHTML(gig.category)}</span>
                    <span class="gig-reward-amount">₹${gig.reward}</span>
                </div>
                <h4 class="gig-card-title" style="font-size:0.95rem">${escapeHTML(gig.title)}</h4>
                <div class="gig-meta-tags">
                    <span class="meta-pill"><i class="ri-map-pin-line"></i> ${escapeHTML(gig.location)}</span>
                </div>
                <button class="btn btn-xs btn-outline btn-view-details" data-gig-id="${gig.id}">View Details</button>
            </div>
        `;
    }

    // 7. MARKETPLACE RENDER
    function updateActiveFiltersSummary() {
        const badgeEl = document.getElementById('active-filter-badge');
        const summaryRow = document.getElementById('active-filters-summary');
        const tagsList = document.getElementById('active-filter-tags-list');

        const activeTags = [];
        if (state.selectedCategory && state.selectedCategory !== 'all') {
            activeTags.push(`Category: ${state.selectedCategory}`);
        }
        if (state.searchQuery && state.searchQuery.trim() !== '') {
            activeTags.push(`Search: "${state.searchQuery.trim()}"`);
        }
        if (state.locationFilter && state.locationFilter !== 'all') {
            activeTags.push(`Location: ${state.locationFilter}`);
        }
        if (state.rewardRangeMax < 2000) {
            activeTags.push(`Max Reward: ₹${state.rewardRangeMax}`);
        }
        if (state.statusFilter && state.statusFilter !== 'available') {
            activeTags.push('Status: All Gigs');
        }

        if (badgeEl) {
            if (activeTags.length > 0) {
                badgeEl.textContent = activeTags.length;
                badgeEl.classList.remove('hidden');
            } else {
                badgeEl.classList.add('hidden');
            }
        }

        if (summaryRow && tagsList) {
            if (activeTags.length > 0) {
                tagsList.innerHTML = activeTags.map(t => `<span class="active-filter-pill">${escapeHTML(t)}</span>`).join('');
                summaryRow.classList.remove('hidden');
            } else {
                tagsList.innerHTML = '';
                summaryRow.classList.add('hidden');
            }
        }
    }

    async function renderMarketplace() {
        let filtered = [...state.gigs];
        let usedBackend = false;

        // If authenticated with Backend API, fetch real Gigs from DB
        if (window.GigAPI && window.getAuthToken && window.getAuthToken()) {
            try {
                let apiSort = 'newest';
                if (state.sortBy === 'reward-high') apiSort = 'highest_pay';
                if (state.sortBy === 'reward-low') apiSort = 'lowest_pay';
                if (state.sortBy === 'deadline') apiSort = 'deadline';
                if (state.sortBy === 'oldest') apiSort = 'oldest';

                const response = await window.GigAPI.getGigs({
                    search: state.searchQuery,
                    category: state.selectedCategory,
                    location: state.locationFilter !== 'all' ? state.locationFilter : '',
                    maximum_reward: state.rewardRangeMax,
                    sort: apiSort,
                    page: 1,
                    limit: 50
                });

                if (response && Array.isArray(response.items) && response.items.length > 0) {
                    usedBackend = true;
                    filtered = response.items.map(g => ({
                        id: g.id,
                        title: g.title,
                        description: g.description || '',
                        category: g.category,
                        reward: g.reward_amount,
                        location: g.location,
                        estimatedDuration: g.estimated_duration || '2 hours',
                        deadline: g.deadline,
                        requiredSkills: g.required_skills || [],
                        status: normalizeGigStatus(g.status),
                        postedBy: g.poster ? g.poster.id : null,
                        posterName: g.poster ? g.poster.name : 'Campus Student',
                        posterRating: g.poster ? g.poster.average_rating : 5.0,
                        posterTrustScore: g.poster ? g.poster.trust_score : 85,
                        posterVerified: g.poster ? g.poster.is_verified : true,
                        createdAt: g.created_at
                    }));
                }
            } catch (err) {
                console.log('Backend Gigs fetch fallback to local state:', err.message);
            }
        }

        if (!usedBackend) {
            // Category Filter
            if (state.selectedCategory !== 'all') {
                filtered = filtered.filter(g => g.category.toLowerCase() === state.selectedCategory.toLowerCase());
            }

            // Search Query
            if (state.searchQuery.trim() !== '') {
                const q = state.searchQuery.toLowerCase();
                filtered = filtered.filter(g =>
                    g.title.toLowerCase().includes(q) ||
                    g.description.toLowerCase().includes(q) ||
                    g.location.toLowerCase().includes(q) ||
                    g.category.toLowerCase().includes(q)
                );
            }

            // Reward Range
            filtered = filtered.filter(g => g.reward <= state.rewardRangeMax);

            // Location Filter
            if (state.locationFilter !== 'all') {
                filtered = filtered.filter(g => g.location.toLowerCase().includes(state.locationFilter.toLowerCase()));
            }

            // Status Filter
            if (state.statusFilter === 'available') {
                filtered = filtered.filter(g => normalizeGigStatus(g.status) === 'available');
            } else {
                filtered = filtered.filter(g => normalizeGigStatus(g.status) !== 'cancelled');
            }

            // Sorting
            if (state.sortBy === 'best-match') {
                filtered.sort((a, b) => {
                    const scoreA = state.currentUser ? calculateGigMatchScore(state.currentUser, a).score : 70;
                    const scoreB = state.currentUser ? calculateGigMatchScore(state.currentUser, b).score : 70;
                    return scoreB - scoreA;
                });
            } else if (state.sortBy === 'newest') {
                filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            } else if (state.sortBy === 'reward-high') {
                filtered.sort((a, b) => b.reward - a.reward);
            } else if (state.sortBy === 'reward-low') {
                filtered.sort((a, b) => a.reward - b.reward);
            } else if (state.sortBy === 'deadline') {
                filtered.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
            }
        }

        updateActiveFiltersSummary();

        const grid = document.getElementById('marketplace-gigs-grid');
        const emptyState = document.getElementById('marketplace-empty-state');

        if (!filtered || filtered.length === 0) {
            if (grid) grid.classList.add('hidden');
            if (emptyState) emptyState.classList.remove('hidden');
        } else {
            if (grid) {
                grid.classList.remove('hidden');
                grid.innerHTML = filtered.map(g => createFullGigCardHTML(g)).join('');
            }
            if (emptyState) emptyState.classList.add('hidden');
        }

        bindCardEvents();
    }

    function createFullGigCardHTML(gig) {
        const poster = state.users.find(u => u.id === gig.postedBy) || { name: 'Campus Student', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80', rating: 4.8 };
        const isSaved = state.savedGigIds.includes(gig.id);
        const statusBadge = getStatusBadge(gig.status);

        return `
            <div class="gig-card" data-gig-id="${gig.id}">
                <div class="gig-card-header">
                    <span class="gig-cat-badge">${escapeHTML(gig.category)}</span>
                    <button class="bookmark-btn ${isSaved ? 'saved' : ''}" data-gig-id="${gig.id}" title="${isSaved ? 'Remove Bookmark' : 'Bookmark Gig'}">
                        <i class="${isSaved ? 'ri-bookmark-3-fill' : 'ri-bookmark-3-line'}"></i>
                    </button>
                </div>

                <h3 class="gig-card-title">${escapeHTML(gig.title)}</h3>
                <p class="gig-card-desc">${escapeHTML(gig.description)}</p>

                <div class="gig-meta-tags">
                    <span class="meta-pill"><i class="ri-map-pin-line"></i> ${escapeHTML(gig.location)}</span>
                    <span class="meta-pill deadline"><i class="ri-time-line"></i> ${formatDeadline(gig.deadline)}</span>
                </div>

                <div class="gig-poster-snippet">
                    <img src="${poster.avatar}" alt="${poster.name}" class="gig-poster-avatar">
                    <div class="gig-poster-info">
                        <strong>${escapeHTML(poster.name)}</strong>
                        <span>★ ${poster.rating || '4.9'} • Verified Student</span>
                    </div>
                </div>

                <div class="gig-card-footer">
                    <div>
                        <span class="gig-reward-amount">₹${gig.reward}</span>
                        ${statusBadge}
                    </div>
                    <button class="btn btn-sm btn-primary btn-view-details" data-gig-id="${gig.id}">View & Apply</button>
                </div>
            </div>
        `;
    }

    // 8. GIG DETAILS MODAL RENDER & LIFECYCLE ACTIONS
    async function openGigDetailsModal(gigId) {
        let gig = state.gigs.find(g => String(g.id) === String(gigId));

        if (window.GigAPI && window.getAuthToken && window.getAuthToken()) {
            try {
                const apiGig = await window.GigAPI.getGigDetails(gigId);
                if (apiGig) {
                    gig = {
                        id: apiGig.id,
                        title: apiGig.title,
                        description: apiGig.description || '',
                        category: apiGig.category,
                        reward: apiGig.reward_amount,
                        location: apiGig.location,
                        estimatedDuration: apiGig.estimated_duration || '2 hours',
                        deadline: apiGig.deadline,
                        requiredSkills: apiGig.required_skills || [],
                        status: normalizeGigStatus(apiGig.status),
                        postedBy: apiGig.poster ? apiGig.poster.id : null,
                        assignedWorker: apiGig.selected_worker_id || null,
                        submissionDetails: apiGig.submission_note ? { notes: apiGig.submission_note, link: apiGig.submission_link } : null,
                        posterName: apiGig.poster ? apiGig.poster.name : 'Campus Student',
                        posterRating: apiGig.poster ? apiGig.poster.average_rating : 5.0,
                        posterTrustScore: apiGig.poster ? apiGig.poster.trust_score : 85,
                        posterVerified: apiGig.poster ? apiGig.poster.is_verified : true,
                        createdAt: apiGig.created_at
                    };
                }
            } catch (err) {
                console.log('Backend fetch gig details error:', err.message);
            }
        }

        if (!gig) return;

        const defaultAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80';
        const poster = (state.users.find(u => String(u.id) === String(gig.postedBy))) || { name: gig.posterName || 'Campus Student', rating: gig.posterRating || 4.9, id: gig.postedBy, avatar: defaultAvatar, dept: 'SASTRA Student' };
        const worker = gig.assignedWorker ? state.users.find(u => String(u.id) === String(gig.assignedWorker)) : null;
        const isPoster = state.currentUser && String(gig.postedBy) === String(state.currentUser.id);
        const isWorker = state.currentUser && String(gig.assignedWorker) === String(state.currentUser.id);

        const myApp = state.currentUser ? state.applications.find(a => String(a.gigId) === String(gig.id) && String(a.applicantId) === String(state.currentUser.id) && a.status !== 'withdrawn') : null;

        const modalBody = document.getElementById('gig-modal-body');

        const normStatus = normalizeGigStatus(gig.status);
        // Render Stepper HTML
        const stepperHTML = createStepperHTML(normStatus);

        // Action buttons based on lifecycle & user role
        let actionButtonsHTML = '';

        if (state.currentUser) {
            if (normStatus === 'available') {
                if (isPoster) {
                    actionButtonsHTML = `
                        <button class="btn btn-danger btn-cancel-gig" data-gig-id="${gig.id}"><i class="ri-delete-bin-line"></i> Cancel Gig</button>
                    `;
                } else {
                    if (!myApp) {
                        actionButtonsHTML = `
                            <button class="btn btn-primary btn-lg btn-open-apply-modal" data-gig-id="${gig.id}"><i class="ri-send-plane-fill"></i> Apply for Gig</button>
                            <button class="btn btn-outline btn-open-chat" data-user-id="${poster.id}" data-gig-id="${gig.id}"><i class="ri-chat-3-line"></i> Chat</button>
                        `;
                    } else if (myApp.status === 'pending') {
                        actionButtonsHTML = `
                            <div class="alert alert-info py-2 px-3 font-weight-bold mb-0 me-2" style="display:inline-flex; align-items:center; gap:6px;">
                                <i class="ri-checkbox-circle-line" style="font-size:1.1rem"></i> Application Submitted
                            </div>
                            <button class="btn btn-outline-danger btn-withdraw-app" data-app-id="${myApp.id}" data-gig-id="${gig.id}"><i class="ri-close-circle-line"></i> Withdraw Application</button>
                        `;
                    }
                }
            } else if (normStatus === 'accepted') {
                if (isWorker) {
                    actionButtonsHTML = `
                        <button class="btn btn-primary btn-lg btn-trigger-start-work" data-gig-id="${gig.id}"><i class="ri-play-circle-fill"></i> Start Work</button>
                        <button class="btn btn-outline btn-open-chat" data-user-id="${poster.id}" data-gig-id="${gig.id}"><i class="ri-chat-3-line"></i> Chat</button>
                    `;
                } else if (isPoster) {
                    actionButtonsHTML = `
                        ${window.getAuthToken && window.getAuthToken() ? `<button class="btn btn-warning btn-lg btn-trigger-lock-payment" data-gig-id="${gig.id}"><i class="ri-lock-line"></i> Lock ₹${gig.reward} in Escrow</button>` : ''}
                        <button class="btn btn-outline btn-open-chat" data-user-id="${gig.assignedWorker}" data-gig-id="${gig.id}"><i class="ri-chat-3-line"></i> Chat Worker</button>
                        <button class="btn btn-danger btn-cancel-gig" data-gig-id="${gig.id}"><i class="ri-close-circle-line"></i> Cancel Gig</button>
                    `;
                }
            } else if (normStatus === 'in_progress') {
                if (isWorker) {
                    actionButtonsHTML = `
                        <button class="btn btn-success btn-lg btn-trigger-submit-work" data-gig-id="${gig.id}"><i class="ri-checkbox-circle-line"></i> Submit Completed Work</button>
                        <button class="btn btn-outline btn-open-chat" data-user-id="${poster.id}" data-gig-id="${gig.id}"><i class="ri-chat-3-line"></i> Chat Requester</button>
                    `;
                } else if (isPoster) {
                    actionButtonsHTML = `
                        <div class="alert alert-info py-2 px-3 font-weight-bold mb-0">Work in Progress by Selected Student</div>
                        <button class="btn btn-outline btn-open-chat" data-user-id="${gig.assignedWorker}" data-gig-id="${gig.id}"><i class="ri-chat-3-line"></i> Message Worker</button>
                    `;
                }
            } else if (normStatus === 'submitted') {
                if (isPoster) {
                    actionButtonsHTML = `
                        <button class="btn btn-success btn-lg btn-trigger-rate-worker" data-gig-id="${gig.id}"><i class="ri-shield-check-line"></i> Confirm Completion & Release Payout</button>
                    `;
                } else if (isWorker) {
                    actionButtonsHTML = `
                        <div class="alert alert-info py-2 px-3 font-weight-bold mb-0">
                            <i class="ri-time-line"></i> Work Submitted! Awaiting Requester Approval.
                        </div>
                    `;
                }
            } else if (normStatus === 'completed') {
                actionButtonsHTML = `
                    <div class="badge badge-success p-2" style="font-size:0.9rem"><i class="ri-checkbox-circle-fill"></i> Gig Completed & Payout Released</div>
                `;
            } else if (normStatus === 'cancelled') {
                actionButtonsHTML = `
                    <div class="badge badge-danger p-2" style="font-size:0.9rem"><i class="ri-close-circle-fill"></i> Gig Cancelled</div>
                `;
            }
        }

        // Applications section HTML for posters
        let applicationsSectionHTML = '';
        if (isPoster && normStatus === 'available') {
            const gigApps = state.applications.filter(a => String(a.gigId) === String(gig.id) && a.status !== 'withdrawn');
            applicationsSectionHTML = `
                <div class="applications-section mt-4 p-3" style="background:var(--bg-input); border-radius:12px; border:1px solid var(--border-color)">
                    <div class="d-flex align-items-center justify-content-between mb-3">
                        <h4 class="mb-0" style="font-size:1.05rem"><i class="ri-user-shared-line text-primary"></i> Received Applications (${gigApps.length})</h4>
                        <span class="text-muted" style="font-size:0.8rem">Review student profiles and select worker</span>
                    </div>
                    ${gigApps.length === 0 ? `
                        <div class="text-center py-4 text-muted">
                            <i class="ri-inbox-archive-line" style="font-size:2rem; opacity:0.5"></i>
                            <p class="mb-0 mt-2" style="font-size:0.88rem">No applications received yet. Interested campus students will appear here!</p>
                        </div>
                    ` : `
                        <div class="applicants-list-grid d-flex flex-column gap-3">
                            ${gigApps.map(app => {
                                const applicant = state.users.find(u => u.id === app.applicantId) || { name: 'Student', rating: 4.8, completedGigsCount: 3, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80', dept: 'SASTRA Student', skills: ['Campus Delivery'] };
                                const trustScore = calculateTrustScore(applicant);
                                return `
                                    <div class="applicant-card p-3" style="background:var(--bg-card); border-radius:10px; border:1px solid var(--border-color); box-shadow:var(--shadow-sm)">
                                        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-2">
                                            <div class="d-flex align-items-center gap-3">
                                                <img src="${applicant.avatar}" alt="${applicant.name}" style="width:46px; height:46px; border-radius:50%; object-fit:cover">
                                                <div>
                                                    <strong style="font-size:0.98rem">${escapeHTML(applicant.name)}</strong>
                                                    <div class="text-muted" style="font-size:0.78rem">${escapeHTML(applicant.dept || 'School of Computing')}</div>
                                                    <div class="d-flex align-items-center gap-2 mt-1" style="font-size:0.78rem">
                                                        <span class="text-warning" style="font-weight:700">★ ${applicant.rating || '4.9'}</span>
                                                        <span class="text-muted">•</span>
                                                        <span class="text-muted">${applicant.completedGigsCount || 5} Completed Gigs</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <span class="badge badge-trust"><i class="ri-shield-check-fill"></i> ${trustScore} Trust Score</span>
                                        </div>

                                        <div class="app-message-box p-2.5 my-2" style="background:var(--primary-light); border-left:3px solid var(--primary); border-radius:6px; font-size:0.86rem; color:var(--text-primary)">
                                            <strong>Message:</strong> "${escapeHTML(app.message)}"
                                        </div>

                                        <div class="d-flex align-items-center justify-content-between flex-wrap gap-2 mt-2 pt-2" style="border-top:1px dashed var(--border-color)">
                                            <div style="font-size:0.78rem" class="text-muted">
                                                <i class="ri-time-line text-warning"></i> Estimated time: <strong class="text-primary">${escapeHTML(app.estimatedTime)}</strong>
                                                ${app.skillsNote ? `<span class="ms-2">• Relevant Skills: <span class="skill-tag-sm">${escapeHTML(app.skillsNote)}</span></span>` : ''}
                                            </div>

                                            <div class="applicant-actions d-flex gap-2 align-items-center">
                                                ${app.status === 'pending' ? `
                                                    <button class="btn btn-xs btn-outline btn-view-applicant-profile" data-user-id="${applicant.id}"><i class="ri-user-3-line"></i> Profile</button>
                                                    <button class="btn btn-xs btn-outline-danger btn-reject-applicant" data-gig-id="${gig.id}" data-app-id="${app.id}"><i class="ri-close-line"></i> Reject</button>
                                                    <button class="btn btn-sm btn-primary btn-select-worker" data-gig-id="${gig.id}" data-app-id="${app.id}" data-applicant-id="${applicant.id}"><i class="ri-checkbox-circle-fill"></i> Select</button>
                                                ` : app.status === 'accepted' ? `
                                                    <span class="badge badge-success"><i class="ri-checkbox-circle-fill"></i> Selected Worker</span>
                                                ` : `
                                                    <span class="badge badge-danger">Declined</span>
                                                `}
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `}
                </div>
            `;
        }

        modalBody.innerHTML = `
            <div class="gig-modal-header">
                <div class="d-flex align-items-center justify-content-between mb-2">
                    <span class="gig-cat-badge">${escapeHTML(gig.category)}</span>
                    <span class="gig-reward-amount" style="font-size:1.6rem">₹${gig.reward}</span>
                </div>
                <h2>${escapeHTML(gig.title)}</h2>
                <div class="gig-meta-tags mt-2">
                    <span class="meta-pill"><i class="ri-map-pin-line"></i> ${escapeHTML(gig.location)}</span>
                    <span class="meta-pill deadline"><i class="ri-time-line"></i> ${formatDeadline(gig.deadline)}</span>
                </div>
            </div>

            <!-- LIFECYCLE STEPPER -->
            ${stepperHTML}

            <div class="gig-details-section">
                <h4>Description & Instructions</h4>
                <p style="white-space: pre-line; color: var(--text-secondary); margin-bottom:16px">${escapeHTML(gig.description)}</p>

                ${gig.requirements && gig.requirements.length > 0 ? `
                    <h4>Requirements</h4>
                    <ul class="mb-4" style="padding-left:20px; color: var(--text-secondary)">
                        ${gig.requirements.map(r => `<li>${escapeHTML(r)}</li>`).join('')}
                    </ul>
                ` : ''}

                ${gig.submissionDetails ? `
                    <div class="submission-proof-box p-3 mb-4" style="background-color:var(--bg-input); border-radius:12px; border:1px solid var(--border-color)">
                        <h4 class="text-success"><i class="ri-checkbox-circle-fill"></i> Submitted Work Proof</h4>
                        <p class="mb-1"><strong>Notes:</strong> ${escapeHTML(gig.submissionDetails.notes)}</p>
                        ${gig.submissionDetails.link ? `<p><strong>Link:</strong> <a href="${escapeHTML(gig.submissionDetails.link)}" target="_blank" class="text-primary">${escapeHTML(gig.submissionDetails.link)}</a></p>` : ''}
                    </div>
                ` : ''}

                <div class="requester-worker-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin:20px 0;">
                    <div class="profile-snippet-card p-3" style="background:var(--bg-input); border-radius:12px">
                        <small class="text-muted">GIG REQUESTER</small>
                        <div class="d-flex align-items-center gap-2 mt-2">
                            <img src="${poster.avatar}" alt="${poster.name}" style="width:42px; height:42px; border-radius:50%; object-fit:cover">
                            <div>
                                <strong>${escapeHTML(poster.name)}</strong>
                                <div style="font-size:0.78rem" class="text-muted">${escapeHTML(poster.dept || 'School of Computing')}</div>
                            </div>
                        </div>
                    </div>

                    <div class="profile-snippet-card p-3" style="background:var(--bg-input); border-radius:12px">
                        <small class="text-muted">Assigned Hustler</small>
                        ${worker ? `
                            <div class="d-flex align-items-center gap-2 mt-2">
                                <img src="${worker.avatar}" alt="${worker.name}" style="width:42px; height:42px; border-radius:50%; object-fit:cover">
                                <div>
                                    <strong>${escapeHTML(worker.name)}</strong>
                                    <div style="font-size:0.78rem" class="text-muted">★ ${worker.rating} Verified Hustler</div>
                                </div>
                            </div>
                        ` : `
                            <p class="mt-2 text-muted" style="font-size:0.85rem">No hustler assigned yet</p>
                        `}
                    </div>
                </div>

                ${applicationsSectionHTML}
            </div>

            <div class="modal-footer-actions d-flex gap-2 justify-content-end mt-4">
                ${actionButtonsHTML}
            </div>
        `;

        document.getElementById('gig-details-modal')?.classList.remove('hidden');
        bindModalEvents();
    }

    function createStepperHTML(status) {
        const steps = [
            { key: 'available', label: 'Available' },
            { key: 'accepted', label: 'In Progress' },
            { key: 'submitted', label: 'Submitted' },
            { key: 'completed', label: 'Completed' }
        ];

        const norm = normalizeGigStatus(status);
        let currentIndex = 0;
        if (norm === 'accepted' || norm === 'in_progress') currentIndex = 1;
        if (norm === 'submitted') currentIndex = 2;
        if (norm === 'completed') currentIndex = 3;

        return `
            <div class="gig-status-stepper">
                <div class="stepper-line">
                    <div class="stepper-line-fill" style="width: ${(currentIndex / 3) * 100}%"></div>
                </div>
                ${steps.map((step, idx) => `
                    <div class="stepper-step ${idx < currentIndex ? 'completed' : ''} ${idx === currentIndex ? 'current' : ''}">
                        <div class="step-circle">${idx < currentIndex ? '<i class="ri-check-line"></i>' : (idx + 1)}</div>
                        <span class="step-label">${step.label}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // 9. POST A GIG FORM HANDLER
    function renderPostRequirementsTags() {
        const holder = document.getElementById('post-requirements-tags-holder');
        if (!holder) return;
        holder.innerHTML = state.postRequirements.map((tag, idx) => `
            <span class="req-tag-pill">
                ${escapeHTML(tag)}
                <button type="button" class="remove-req-tag" data-index="${idx}" aria-label="Remove requirement"><i class="ri-close-line"></i></button>
            </span>
        `).join('');
    }

    function renderPostGigForm() {
        const deadlineInput = document.getElementById('gig-post-deadline');
        if (deadlineInput) {
            const now = new Date();
            const pad = n => String(n).padStart(2, '0');
            const toLocalInput = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
            deadlineInput.min = toLocalInput(now);
            if (!deadlineInput.value) {
                const def = new Date(now.getTime() + 2 * 60 * 60 * 1000);
                deadlineInput.value = toLocalInput(def);
            }
        }
        const rewardInput = document.getElementById('gig-post-reward');
        const escrowEl = document.getElementById('post-gig-escrow-amount');
        if (escrowEl) {
            const val = parseInt(rewardInput?.value || '350', 10);
            escrowEl.textContent = `₹${isNaN(val) ? 350 : val}`;
        }
        renderPostRequirementsTags();
    }

    async function handlePostGigSubmit(e) {
        e.preventDefault();
        if (!state.currentUser) {
            showToast('Please sign in to post a campus gig.', 'error');
            switchView('auth');
            return;
        }

        const title = document.getElementById('gig-post-title')?.value.trim() || '';
        const category = document.getElementById('gig-post-category')?.value || 'Errands';
        const location = document.getElementById('gig-post-location')?.value || 'Tech Park & Computer Labs';
        const description = document.getElementById('gig-post-desc')?.value.trim() || '';
        const reward = parseInt(document.getElementById('gig-post-reward')?.value || '0', 10);
        const deadline = document.getElementById('gig-post-deadline')?.value || '';

        let attachmentUrl = null;
        if (selectedPostFile && window.UploadAPI) {
            try {
                showToast('Uploading file attachment...', 'info');
                const uploadRes = await window.UploadAPI.uploadFile(selectedPostFile);
                if (uploadRes && uploadRes.file_url) {
                    attachmentUrl = uploadRes.file_url;
                }
            } catch (uploadErr) {
                showToast(`Attachment upload failed: ${uploadErr.message}`, 'error');
                return;
            }
        }

        // If backend auth token is present, post via API
        if (window.getAuthToken && window.getAuthToken()) {
            try {
                const fullDescription = attachmentUrl 
                    ? `${description}\n\n[Attachment: ${attachmentUrl}]`
                    : description;

                const createdGig = await window.GigAPI.createGig({
                    title: title,
                    description: fullDescription,
                    category: category,
                    reward_amount: reward,
                    location: location,
                    estimated_duration: "2 hours",
                    deadline: deadline ? new Date(deadline).toISOString() : null,
                    required_skills: ["Campus verified student"]
                });

                showToast(`Gig "${createdGig.title}" posted successfully!`, 'success');
                document.getElementById('post-gig-form').reset();
                selectedPostFile = null;
                document.getElementById('post-file-preview')?.classList.add('hidden');
                switchView('marketplace');
                renderMarketplace();
                return;
            } catch (err) {
                console.warn('Backend create Gig error:', err.message);
                showToast(err.message || 'Failed to post Gig. Please check your details.', 'error');
                return;
            }
        }

        if (reward > state.currentUser.walletBalance) {
            showToast(`Insufficient Escrow Balance! You need ₹${reward} in your wallet to post this gig.`, 'warning');
            switchView('payments');
            return;
        }

        // Deduct Escrow locally
        state.currentUser.walletBalance -= reward;
        state.currentUser.pendingEscrow += reward;

        const newGig = {
            id: 'gig_' + Date.now(),
            title,
            category,
            location,
            description,
            reward,
            deadline,
            postedBy: state.currentUser.id,
            assignedWorker: null,
            status: 'available',
            submissionDetails: null,
            requirements: state.postRequirements.length > 0 ? [...state.postRequirements] : ['Campus verified student'],
            requiredSkills: state.postRequirements.length > 0 ? [...state.postRequirements] : ['Campus Task'],
            estimatedDuration: '1 hour',
            createdAt: new Date().toISOString(),
            savedBy: []
        };

        state.gigs.unshift(newGig);
        state.postRequirements = [];
        renderPostRequirementsTags();

        // Record Transaction
        state.transactions.unshift({
            id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
            date: new Date().toLocaleString(),
            desc: `Escrow Reserve for "${title.slice(0, 25)}..."`,
            type: 'Escrow Hold',
            amount: -reward,
            status: 'Locked in Escrow'
        });

        // Add Notification
        state.notifications.unshift({
            id: 'notif_' + Date.now(),
            userId: state.currentUser.id,
            type: 'gig',
            title: 'Gig Published Successfully',
            message: `Your gig "${title}" is live for campus students. ₹${reward} reserved in Escrow.`,
            timestamp: 'Just now',
            isRead: false,
            link: 'my-gigs'
        });

        saveState();
        showToast(`Gig published! ₹${reward} held in Escrow protection.`, 'success');
        document.getElementById('post-gig-form').reset();
        switchView('my-gigs');
    }

    // 10. MY GIGS RENDER
    function renderMyGigs() {
        if (!state.currentUser) return;

        const user = state.currentUser;
        const posted = state.gigs.filter(g => g.postedBy === user.id);
        const accepted = state.gigs.filter(g => g.assignedWorker === user.id && ['accepted', 'in_progress', 'submitted'].includes(g.status));
        const completed = state.gigs.filter(g => (g.postedBy === user.id || g.assignedWorker === user.id) && g.status === 'completed');
        const saved = state.gigs.filter(g => state.savedGigIds.includes(g.id));

        const postedEl = document.getElementById('count-posted');
        if (postedEl) postedEl.textContent = posted.length;
        const acceptedEl = document.getElementById('count-accepted');
        if (acceptedEl) acceptedEl.textContent = accepted.length;
        const completedEl = document.getElementById('count-completed');
        if (completedEl) completedEl.textContent = completed.length;
        const savedEl = document.getElementById('count-saved');
        if (savedEl) savedEl.textContent = saved.length;

        let activeList = [];
        if (state.activeMyGigsTab === 'posted') activeList = posted;
        else if (state.activeMyGigsTab === 'accepted') activeList = accepted;
        else if (state.activeMyGigsTab === 'completed') activeList = completed;
        else if (state.activeMyGigsTab === 'saved') activeList = saved;

        const container = document.getElementById('my-gigs-container');
        const emptyBox = document.getElementById('my-gigs-empty');

        if (activeList.length === 0) {
            container.innerHTML = '';
            container.classList.add('hidden');
            emptyBox.classList.remove('hidden');
        } else {
            emptyBox.classList.add('hidden');
            container.classList.remove('hidden');
            container.innerHTML = activeList.map(g => createFullGigCardHTML(g)).join('');
            bindCardEvents();
        }
    }

    // 11. MESSAGES & CHAT RENDER
    function openOrCreateConversation(partnerId, gigId) {
        if (!state.currentUser || !partnerId) return;
        const existing = state.messages.find(m =>
            ((String(m.senderId) === String(state.currentUser.id) && String(m.receiverId) === String(partnerId)) ||
             (String(m.receiverId) === String(state.currentUser.id) && String(m.senderId) === String(partnerId))) &&
            (!gigId || String(m.gigId) === String(gigId))
        );
        if (existing) {
            state.activeConvoId = existing.convoId;
        } else {
            const newConvoId = `convo_${Date.now()}`;
            const gig = state.gigs.find(g => String(g.id) === String(gigId));
            state.messages.push({
                id: 'msg_' + Date.now(),
                convoId: newConvoId,
                gigId: gigId || null,
                senderId: state.currentUser.id,
                receiverId: partnerId,
                text: gig ? `Hi! I have a question about "${gig.title}".` : 'Hi! Let us coordinate on campus.',
                timestamp: new Date().toISOString(),
                isRead: true
            });
            state.activeConvoId = newConvoId;
            saveState();
        }
        switchView('messages');
    }

    function renderMessages() {
        if (!state.currentUser) return;

        const user = state.currentUser;

        // Find all conversations involving current user (keeping latest message preview)
        const convosMap = {};
        state.messages.forEach(m => {
            if (String(m.senderId) === String(user.id) || String(m.receiverId) === String(user.id)) {
                const partnerId = String(m.senderId) === String(user.id) ? m.receiverId : m.senderId;
                convosMap[m.convoId] = {
                    convoId: m.convoId,
                    partnerId: partnerId,
                    gigId: m.gigId,
                    lastMsg: m.text,
                    timestamp: m.timestamp,
                    isRead: m.isRead || String(m.senderId) === String(user.id)
                };
            }
        });

        let convosList = Object.values(convosMap);
        if (state.chatSearchQuery && state.chatSearchQuery.trim() !== '') {
            const q = state.chatSearchQuery.toLowerCase();
            convosList = convosList.filter(c => {
                const partner = state.users.find(u => String(u.id) === String(c.partnerId));
                const gig = state.gigs.find(g => String(g.id) === String(c.gigId));
                return (partner?.name || '').toLowerCase().includes(q) ||
                    (gig?.title || '').toLowerCase().includes(q) ||
                    (c.lastMsg || '').toLowerCase().includes(q);
            });
        }

        if (convosList.length > 0 && !convosMap[state.activeConvoId]) {
            state.activeConvoId = convosList[0].convoId;
        }

        const convosContainer = document.getElementById('conversations-list-container');

        if (convosList.length === 0) {
            convosContainer.innerHTML = `<p class="text-muted text-center py-4" style="font-size:0.85rem">No matching chat conversations</p>`;
        } else {
            convosContainer.innerHTML = convosList.map(c => {
                const partner = state.users.find(u => String(u.id) === String(c.partnerId)) || { name: 'Campus Student', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' };
                const gig = state.gigs.find(g => String(g.id) === String(c.gigId));
                const isActive = c.convoId === state.activeConvoId;
                const timeLabel = c.timestamp ? new Date(c.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Now';
                return `
                    <div class="convo-item ${isActive ? 'active' : ''}" data-convo-id="${c.convoId}">
                        <img src="${partner.avatar}" alt="${escapeHTML(partner.name)}" class="convo-avatar">
                        <div class="convo-info">
                            <div class="convo-name-row">
                                <strong>${escapeHTML(partner.name)}</strong>
                                <span class="convo-time">${timeLabel}</span>
                            </div>
                            ${gig ? `<span class="convo-gig-snippet">Gig: ${escapeHTML(gig.title.slice(0, 26))}${gig.title.length > 26 ? '...' : ''}</span>` : ''}
                            <p class="convo-last-msg">${escapeHTML(c.lastMsg)}</p>
                        </div>
                    </div>
                `;
            }).join('');

            convosContainer.querySelectorAll('.convo-item').forEach(item => {
                item.addEventListener('click', () => {
                    const convoId = item.getAttribute('data-convo-id');
                    if (convoId) {
                        state.activeConvoId = convoId;
                        state.messages.forEach(m => {
                            if (m.convoId === convoId && String(m.receiverId) === String(state.currentUser.id)) {
                                m.isRead = true;
                            }
                        });
                        saveState();
                        updateHeaderUI();
                        updateSidebarBadges();
                        renderMessages();
                        // Mobile split view toggle
                        if (window.innerWidth <= 1024) {
                            document.querySelector('.chat-sidebar')?.classList.add('hidden-mobile');
                            document.getElementById('chat-main-panel')?.classList.remove('hidden-mobile');
                        }
                    }
                });
            });
        }

        // Render Active Message Thread
        renderActiveChatThread();
    }

    function renderActiveChatThread() {
        const activeMsgs = state.messages.filter(m => m.convoId === state.activeConvoId);
        const body = document.getElementById('chat-messages-body');
        const viewGigBtn = document.getElementById('chat-view-gig-btn');

        if (activeMsgs.length === 0) {
            if (viewGigBtn) viewGigBtn.removeAttribute('data-gig-id');
            body.innerHTML = `
                <div class="chat-placeholder">
                    <i class="ri-chat-smile-2-line"></i>
                    <p>No messages yet. Select a conversation or start one from a gig card!</p>
                </div>
            `;
            return;
        }

        const firstMsg = activeMsgs[0];
        const partnerId = String(firstMsg.senderId) === String(state.currentUser.id) ? firstMsg.receiverId : firstMsg.senderId;
        const partner = state.users.find(u => String(u.id) === String(partnerId)) || { name: 'Student', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' };
        const gig = state.gigs.find(g => String(g.id) === String(firstMsg.gigId));

        const partnerNameEl = document.getElementById('chat-partner-name');
        if (partnerNameEl) partnerNameEl.textContent = partner.name;
        const partnerAvatarEl = document.getElementById('chat-partner-avatar');
        if (partnerAvatarEl) partnerAvatarEl.src = partner.avatar;
        const gigTitleTagEl = document.getElementById('chat-gig-title-tag');
        if (gigTitleTagEl) gigTitleTagEl.textContent = gig ? `Gig: ${gig.title}` : 'Campus Direct Chat';
        if (viewGigBtn) {
            if (gig) {
                viewGigBtn.setAttribute('data-gig-id', gig.id);
                viewGigBtn.classList.remove('hidden');
            } else {
                viewGigBtn.classList.add('hidden');
            }
        }

        body.innerHTML = activeMsgs.map(m => {
            const isSent = String(m.senderId) === String(state.currentUser.id);
            return `
                <div class="message-bubble-wrapper ${isSent ? 'sent' : 'received'}">
                    <div class="msg-bubble">${escapeHTML(m.text)}</div>
                    <span class="msg-time">${new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
            `;
        }).join('');

        body.scrollTop = body.scrollHeight;
    }

    function handleSendChatMessage(e) {
        e.preventDefault();
        const input = document.getElementById('chat-input-field');
        const text = input.value.trim();
        if (!text || !state.currentUser) return;

        const activeMsgs = state.messages.filter(m => m.convoId === state.activeConvoId);
        let partnerId = 'usr_2';
        let gigId = 'gig_2';

        if (activeMsgs.length > 0) {
            partnerId = activeMsgs[0].senderId === state.currentUser.id ? activeMsgs[0].receiverId : activeMsgs[0].senderId;
            gigId = activeMsgs[0].gigId;
        }

        const newMsg = {
            id: 'msg_' + Date.now(),
            convoId: state.activeConvoId,
            gigId: gigId,
            senderId: state.currentUser.id,
            receiverId: partnerId,
            text: text,
            timestamp: new Date().toISOString(),
            isRead: true
        };

        state.messages.push(newMsg);
        input.value = '';
        saveState();
        renderMessages();
    }

    // 12. PAYMENTS & UPI ESCROW RENDER
    function renderPayments(filterType = 'all') {
        if (!state.currentUser) return;

        const balEl = document.getElementById('payment-page-balance');
        if (balEl) balEl.textContent = `₹${state.currentUser.walletBalance}`;

        const earnedEl = document.getElementById('payment-page-earned');
        if (earnedEl) earnedEl.textContent = `₹${state.currentUser.totalEarned}`;

        const pendingEl = document.getElementById('payment-page-pending');
        if (pendingEl) pendingEl.textContent = `₹${state.currentUser.pendingEscrow}`;

        const tbody = document.getElementById('transactions-table-body');
        if (!tbody) return;

        let txs = state.transactions;
        if (filterType && filterType !== 'all') {
            txs = txs.filter(t => {
                const type = (t.type || '').toLowerCase();
                const filter = filterType.toLowerCase();
                if (filter === 'earnings') return type.includes('earn') || type.includes('payout') || type.includes('refund');
                if (filter === 'deposits') return type.includes('deposit');
                if (filter === 'escrow hold' || filter === 'escrow') return type.includes('escrow') || type.includes('hold');
                return true;
            });
        }

        if (txs.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center py-4 text-muted">No transactions found for filter: ${escapeHTML(filterType)}.</td></tr>`;
            return;
        }

        tbody.innerHTML = txs.map(t => `
            <tr>
                <td><strong>${t.id}</strong></td>
                <td>${t.date}</td>
                <td>${escapeHTML(t.desc)}</td>
                <td><span class="badge ${t.amount > 0 ? 'badge-success' : 'badge-warning'}">${t.type}</span></td>
                <td style="font-weight:700; color: ${t.amount > 0 ? 'var(--color-success)' : 'var(--text-primary)'}">${t.amount > 0 ? '+' : ''}₹${Math.abs(t.amount)}</td>
                <td><span class="badge badge-success">${t.status}</span></td>
            </tr>
        `).join('');
    }

    function handleUPIPaymentSubmit(e) {
        e.preventDefault();
        const actionType = document.getElementById('upi-action-type')?.value || 'deposit';
        const amount = parseInt(document.getElementById('upi-amount-input')?.value || '0', 10);
        const upiId = document.getElementById('upi-vpa-input')?.value || '';

        if (amount <= 0 || isNaN(amount)) {
            showToast('Please enter a valid payment amount.', 'warning');
            return;
        }

        if (actionType === 'deposit') {
            state.currentUser.walletBalance += amount;
            state.transactions.unshift({
                id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
                date: new Date().toLocaleString(),
                desc: `UPI Deposit via ${upiId}`,
                type: 'Deposits',
                amount: amount,
                status: 'Completed'
            });
            showToast(`₹${amount} added successfully to your Escrow wallet!`, 'success');
        } else {
            if (amount > state.currentUser.walletBalance) {
                showToast('Insufficient wallet balance to withdraw this amount.', 'error');
                return;
            }
            state.currentUser.walletBalance -= amount;
            state.transactions.unshift({
                id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
                date: new Date().toLocaleString(),
                desc: `UPI Payout Withdrawal to ${upiId}`,
                type: 'Withdrawal',
                amount: -amount,
                status: 'Completed'
            });
            showToast(`₹${amount} transferred to your UPI account (${upiId})!`, 'success');
        }

        saveState();
        document.getElementById('upi-payment-modal')?.classList.add('hidden');
        renderApp();
    }

    // 13. NOTIFICATIONS RENDER
    function renderNotifications(categoryFilter = 'all') {
        if (!state.currentUser) return;

        let userNotifs = state.notifications.filter(n => n.userId === state.currentUser.id);

        if (categoryFilter && categoryFilter !== 'all') {
            userNotifs = userNotifs.filter(n => (n.type || 'gig').toLowerCase() === categoryFilter.toLowerCase());
        }

        const container = document.getElementById('notifications-full-list');
        const countAllEl = document.getElementById('notif-count-all');
        if (countAllEl) countAllEl.textContent = userNotifs.length;

        if (!container) return;

        if (userNotifs.length === 0) {
            container.innerHTML = `<div class="empty-state-box text-center py-5"><p class="text-muted">No notifications found in this category.</p></div>`;
            return;
        }

        container.innerHTML = userNotifs.map(n => `
            <div class="content-card notif-card-item ${!n.isRead ? 'border-primary' : ''}" style="margin-bottom:12px; padding:16px;" onclick="window.UniGigs.switchView('${n.link}')">
                <div class="d-flex align-items-center justify-content-between">
                    <div class="d-flex align-items-center gap-3">
                        <i class="ri-notification-badge-fill text-primary" style="font-size:1.5rem"></i>
                        <div>
                            <strong style="font-size:1rem">${escapeHTML(n.title)}</strong>
                            <p style="font-size:0.88rem; color:var(--text-secondary)" class="mb-0">${escapeHTML(n.message)}</p>
                        </div>
                    </div>
                    <span class="text-muted" style="font-size:0.78rem">${n.timestamp}</span>
                </div>
            </div>
        `).join('');
    }

    // 14. PROFILE RENDER
    function renderProfile() {
        if (!state.currentUser) return;

        const user = state.currentUser;
        const profNameEl = document.getElementById('profile-page-name');
        if (profNameEl) profNameEl.textContent = user.name;
        const profDeptEl = document.getElementById('profile-page-dept');
        if (profDeptEl) profDeptEl.textContent = `${user.dept} • ${user.year}`;
        const profCampusEl = document.getElementById('profile-page-campus');
        if (profCampusEl) profCampusEl.innerHTML = `<i class="ri-building-4-line"></i> ${user.campus || 'SASTRA Deemed University, Thanjavur'}`;
        const profAvatarEl = document.getElementById('profile-page-avatar');
        if (profAvatarEl) profAvatarEl.src = user.avatar;
        const profRatingEl = document.getElementById('profile-page-rating');
        if (profRatingEl) profRatingEl.textContent = `${user.rating} ★`;
        const profCompEl = document.getElementById('profile-page-completed');
        if (profCompEl) profCompEl.textContent = user.completedGigsCount;
        const profEarnedEl = document.getElementById('profile-page-earned');
        if (profEarnedEl) profEarnedEl.textContent = `₹${user.totalEarned}`;
        const profBioEl = document.getElementById('profile-page-bio');
        if (profBioEl) profBioEl.textContent = user.bio;
        const profEmailEl = document.getElementById('profile-page-email');
        if (profEmailEl) profEmailEl.textContent = user.email;
        const profUpiEl = document.getElementById('profile-page-upi');
        if (profUpiEl) profUpiEl.textContent = user.upiId || 'Not connected';

        // Render Skills Tags
        const skillsContainer = document.getElementById('profile-skills-tags');
        if (skillsContainer && user.skills) {
            skillsContainer.innerHTML = user.skills.map(s => `<span class="skill-tag">${escapeHTML(s)}</span>`).join('');
        }

        // Pre-fill Edit Profile form fields
        const editName = document.getElementById('edit-name');
        if (editName) editName.value = user.name || '';

        const editDept = document.getElementById('edit-dept');
        if (editDept) editDept.value = user.dept || '';

        const editBio = document.getElementById('edit-bio');
        if (editBio) editBio.value = user.bio || '';

        const editUpi = document.getElementById('edit-upi');
        if (editUpi) editUpi.value = user.upiId || '';

        const editSkills = document.getElementById('edit-skills');
        if (editSkills && user.skills) editSkills.value = user.skills.join(', ');

        const editCats = document.getElementById('edit-categories');
        if (editCats) editCats.value = (user.preferredCategories || ['Printing', 'Academic Help', 'Technical Help']).join(', ');

        const editAvail = document.getElementById('edit-availability');
        if (editAvail) editAvail.value = user.availability || 'Evenings & Weekends';

        const editMin = document.getElementById('edit-reward-min');
        if (editMin) editMin.value = user.preferredRewardMin || 150;

        const editMax = document.getElementById('edit-reward-max');
        if (editMax) editMax.value = user.preferredRewardMax || 1000;

        // Sync Preferences Checkboxes
        const prefs = user.preferences || { emailAlerts: true, chatSounds: true };
        const prefEmail = document.getElementById('pref-email-alerts');
        if (prefEmail) prefEmail.checked = prefs.emailAlerts !== false;
        const prefSound = document.getElementById('pref-chat-sounds');
        if (prefSound) prefSound.checked = prefs.chatSounds !== false;

        // Render Reviews & Dynamic Rating Breakdown
        const userReviews = state.reviews.filter(r => String(r.targetUserId) === String(user.id));
        const reviewsContainer = document.getElementById('profile-reviews-list');
        const reviewsCountEl = document.getElementById('profile-reviews-count');
        if (reviewsCountEl) reviewsCountEl.textContent = userReviews.length;

        const bigScoreEl = document.getElementById('reviews-big-score');
        if (bigScoreEl) {
            const avg = userReviews.length > 0
                ? (userReviews.reduce((s, r) => s + Number(r.rating || 5), 0) / userReviews.length).toFixed(1)
                : (user.rating || 5.0);
            bigScoreEl.textContent = avg;
        }
        const totalLabelEl = document.getElementById('reviews-total-label');
        if (totalLabelEl) {
            totalLabelEl.textContent = `Based on ${userReviews.length} student review${userReviews.length === 1 ? '' : 's'}`;
        }
        const breakdownEl = document.getElementById('reviews-breakdown-bars');
        if (breakdownEl) {
            const total = Math.max(1, userReviews.length);
            breakdownEl.innerHTML = [5, 4, 3, 2, 1].map(star => {
                const cnt = userReviews.filter(r => Math.round(Number(r.rating || 5)) === star).length;
                const pct = userReviews.length > 0 ? Math.round((cnt / total) * 100) : 0;
                return `
                    <div class="bar-row"><span>${star} Star${star > 1 ? 's' : ''}</span>
                        <div class="bar-bg">
                            <div class="bar-fill" style="width: ${pct}%;"></div>
                        </div> <span>${cnt}</span>
                    </div>
                `;
            }).join('');
        }

        if (reviewsContainer) {
            if (userReviews.length === 0) {
                reviewsContainer.innerHTML = `<div class="content-card text-center py-4 text-muted">No peer reviews received yet. Complete a campus gig to earn your first rating!</div>`;
            } else {
                reviewsContainer.innerHTML = userReviews.map(r => `
                    <div class="content-card p-3 mb-3">
                        <div class="d-flex align-items-center justify-content-between mb-2">
                            <div class="d-flex align-items-center gap-2">
                                <img src="${r.reviewerAvatar}" alt="${escapeHTML(r.reviewerName)}" style="width:36px; height:36px; border-radius:50%; object-fit:cover">
                                <div>
                                    <strong>${escapeHTML(r.reviewerName)}</strong>
                                    <div class="stars-gold" style="font-size:0.8rem">★ ${r.rating}.0</div>
                                </div>
                            </div>
                            <span class="text-muted" style="font-size:0.75rem">${r.date}</span>
                        </div>
                        <p style="font-size:0.88rem; color:var(--text-secondary)">${escapeHTML(r.text)}</p>
                    </div>
                `).join('');
            }
        }
    }

    async function handleEditProfileSubmit(e) {
        e.preventDefault();
        if (!state.currentUser) return;

        const name = document.getElementById('edit-name')?.value.trim() || state.currentUser.name;
        const dept = document.getElementById('edit-dept')?.value.trim() || state.currentUser.dept;
        const bio = document.getElementById('edit-bio')?.value.trim() || state.currentUser.bio;
        const rawSkills = document.getElementById('edit-skills')?.value || '';
        const skills = rawSkills.split(',').map(s => s.trim()).filter(Boolean);

        // If backend auth token is present, update via PUT /users/me
        if (window.getAuthToken && window.getAuthToken()) {
            try {
                const updatedUser = await window.UserAPI.updateProfile({
                    name: name,
                    department: dept,
                    bio: bio,
                    skills: skills
                });
                
                state.currentUser.name = updatedUser.name;
                state.currentUser.dept = updatedUser.department || dept;
                state.currentUser.bio = updatedUser.bio || bio;
                state.currentUser.skills = updatedUser.skills || skills;
            } catch (err) {
                console.warn('API update failed, saving locally:', err.message);
                showToast(err.message || 'Profile update failed. Please check your details.', 'error');
                return;
            }
        } else {
            state.currentUser.name = name;
            state.currentUser.dept = dept;
            state.currentUser.bio = bio;
            state.currentUser.skills = skills;
        }

        const upiVal = document.getElementById('edit-upi')?.value.trim();
        if (upiVal !== undefined) state.currentUser.upiId = upiVal;
        const rawCats = document.getElementById('edit-categories')?.value || '';
        state.currentUser.preferredCategories = rawCats.split(',').map(c => c.trim()).filter(Boolean);

        const minRew = parseInt(document.getElementById('edit-reward-min')?.value, 10);
        const maxRew = parseInt(document.getElementById('edit-reward-max')?.value, 10);
        if (!isNaN(minRew)) state.currentUser.preferredRewardMin = minRew;
        if (!isNaN(maxRew)) state.currentUser.preferredRewardMax = maxRew;

        const avail = document.getElementById('edit-availability')?.value.trim();
        if (avail) state.currentUser.availability = avail;

        saveState();
        showToast('Profile updated successfully!', 'success');
        renderProfile();
        renderBestMatchesSection();
    }

    // 15. SASTRA AUTHENTICATION & OTP VERIFICATION ENGINE
    function formatSastraEmail(regNo) {
        if (!regNo) return '';
        let clean = String(regNo).trim().toLowerCase();
        if (clean.includes('@')) clean = clean.split('@')[0];
        return `${clean}@sastra.ac.in`;
    }

    function extractRegNo(emailOrRegNo) {
        if (!emailOrRegNo) return '';
        let clean = String(emailOrRegNo).trim().toLowerCase();
        if (clean.includes('@')) return clean.split('@')[0];
        return clean;
    }

    function validateRegNo(regNo) {
        const clean = extractRegNo(regNo);
        if (!clean) return { valid: false, message: 'Registration number is required.' };
        if (/\s/.test(clean)) return { valid: false, message: 'Registration number cannot contain spaces.' };
        if (!/^[a-zA-Z0-9]{4,16}$/.test(clean)) return { valid: false, message: 'Invalid format. Use 5-15 alphanumeric characters (e.g. 124003189).' };
        return { valid: true, regNo: clean };
    }

    function evaluatePasswordStrength(password) {
        if (!password) return { score: 0, label: '' };
        let score = 0;
        if (password.length >= 6) score++;
        if (password.length >= 10) score++;
        if (/[A-Z]/.test(password) && /[0-9]/.test(password)) score++;
        if (/[^a-zA-Z0-9]/.test(password)) score++;
        return score;
    }

    let activeOTP = {
        code: null,
        email: null,
        pendingUser: null,
        expiresAt: 0,
        timerId: null
    };

    async function sendOTP(email, pendingUser) {
        const signupBtn = document.getElementById('signup-submit-btn');
        if (signupBtn) {
            signupBtn.disabled = true;
            signupBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Sending OTP...';
        }

        const emailEl = document.getElementById('otp-target-email');
        const errEl = document.getElementById('otp-error-msg');
        if (emailEl) emailEl.textContent = email;
        if (errEl) errEl.classList.add('hidden');

        try {
            if (window.UserAPI && window.UserAPI.requestOTP) {
                await window.UserAPI.requestOTP(email);
            }

            activeOTP = {
                email,
                pendingUser,
                expiresAt: Date.now() + 300000,
                timerId: null
            };

            document.querySelectorAll('.otp-digit').forEach(input => {
                input.value = '';
                input.classList.remove('filled');
            });

            startOTPTimer(60);

            document.getElementById('otp-verification-modal')?.classList.remove('hidden');
            setTimeout(() => {
                document.querySelector('.otp-digit[data-index="0"]')?.focus();
            }, 150);

            showToast(`Verification code sent to ${email}`, 'success');
        } catch (err) {
            const errBox = document.getElementById('signup-confirm-error') || document.getElementById('signup-regno-error');
            const errorMsg = err.message || 'Unable to send OTP right now. Please try again.';
            if (errBox) {
                errBox.textContent = errorMsg;
                errBox.classList.remove('hidden');
            }
            showToast(errorMsg, 'error');
        } finally {
            if (signupBtn) {
                signupBtn.disabled = false;
                signupBtn.innerHTML = '<i class="ri-checkbox-circle-fill"></i> Complete Registration';
            }
        }
    }

    function startOTPTimer(seconds) {
        const timerDisplay = document.getElementById('otp-timer-display');
        const resendBtn = document.getElementById('resend-otp-btn');
        if (resendBtn) resendBtn.disabled = true;

        let remaining = seconds;
        if (activeOTP.timerId) clearInterval(activeOTP.timerId);

        function updateDisplay() {
            const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
            const secs = String(remaining % 60).padStart(2, '0');
            if (timerDisplay) timerDisplay.textContent = `${mins}:${secs}`;

            if (remaining <= 0) {
                clearInterval(activeOTP.timerId);
                if (timerDisplay) timerDisplay.textContent = '00:00';
                if (resendBtn) resendBtn.disabled = false;
            }
            remaining--;
        }

        updateDisplay();
        activeOTP.timerId = setInterval(updateDisplay, 1000);
    }

    async function verifyOTP(enteredCode) {
        const errorBox = document.getElementById('otp-error-msg');
        const verifyBtn = document.getElementById('submit-otp-btn') || document.getElementById('otp-submit-btn');

        if (verifyBtn) {
            verifyBtn.disabled = true;
            verifyBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Verifying...';
        }

        try {
            if (window.UserAPI && window.UserAPI.verifyOTP) {
                await window.UserAPI.verifyOTP(activeOTP.email, enteredCode);
            }

            // OTP Verified successfully! Register user account
            const newUser = activeOTP.pendingUser;
            if (newUser) {
                newUser.isVerified = true;

                // Sync with backend DB if API available
                try {
                    if (window.UserAPI && window.UserAPI.signup) {
                        const tokenRes = await window.UserAPI.signup({
                            name: newUser.name,
                            registration_number: newUser.regNo,
                            email: newUser.email,
                            password: newUser.password
                        });
                        if (tokenRes && tokenRes.access_token) {
                            window.setAuthToken(tokenRes.access_token);
                        }
                    }
                } catch (signupErr) {
                    console.log('Backend signup sync note:', signupErr.message);
                }

                state.users.push(newUser);
                state.currentUser = newUser;
                saveState();
            }

            if (activeOTP.timerId) clearInterval(activeOTP.timerId);
            activeOTP = { code: null, email: null, pendingUser: null, expiresAt: 0, timerId: null };

            document.getElementById('otp-verification-modal')?.classList.add('hidden');
            showToast(`Account verified! Welcome to UniGigs, ${newUser ? newUser.name : 'Student'}!`, 'success');
            switchView('dashboard');
            return true;
        } catch (err) {
            const errorMsg = err.message || 'Invalid 6-digit OTP code. Please check and try again.';
            if (errorBox) {
                errorBox.textContent = errorMsg;
                errorBox.classList.remove('hidden');
            }
            showToast(errorMsg, 'error');
            return false;
        } finally {
            if (verifyBtn) {
                verifyBtn.disabled = false;
                verifyBtn.innerHTML = '<i class="ri-checkbox-circle-line"></i> Verify & Sign Up';
            }
        }
    }

    async function handleLoginSubmit(e) {
        e.preventDefault();
        const regnoInput = document.getElementById('login-regno');
        const passInput = document.getElementById('login-password');
        const regnoErr = document.getElementById('login-regno-error');
        const passErr = document.getElementById('login-password-error');

        if (regnoErr) regnoErr.classList.add('hidden');
        if (passErr) passErr.classList.add('hidden');

        const regValidation = validateRegNo(regnoInput ? regnoInput.value : '');
        if (!regValidation.valid) {
            if (regnoErr) {
                regnoErr.textContent = regValidation.message;
                regnoErr.classList.remove('hidden');
            }
            showToast(regValidation.message, 'error');
            return;
        }

        const regNo = regValidation.regNo;
        const sastraEmail = formatSastraEmail(regNo);
        const pass = passInput ? passInput.value : '';

        // Attempt backend authentication first if available
        if (window.UserAPI && window.UserAPI.login) {
            try {
                const tokenRes = await window.UserAPI.login({ email: sastraEmail, password: pass });
                if (tokenRes && tokenRes.access_token && tokenRes.user) {
                    window.setAuthToken(tokenRes.access_token);
                    let localUser = state.users.find(u => u.regNo === regNo || u.email === sastraEmail);
                    if (!localUser) {
                        localUser = {
                            id: tokenRes.user.id,
                            regNo: tokenRes.user.registration_number,
                            name: tokenRes.user.name,
                            email: tokenRes.user.email,
                            dept: tokenRes.user.department || 'School of Computing, SASTRA',
                            year: tokenRes.user.year || '3rd Year',
                            campus: 'SASTRA Deemed University, Thanjavur',
                            bio: tokenRes.user.bio || 'Verified SASTRA student.',
                            skills: tokenRes.user.skills || ['Campus Errands'],
                            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
                            walletBalance: 1200,
                            pendingEscrow: 0,
                            totalEarned: 0,
                            rating: tokenRes.user.average_rating || 5.0,
                            reviewCount: 0,
                            completedGigsCount: tokenRes.user.completed_gigs_count || 0,
                            upiId: `${regNo}@upi`,
                            isVerified: tokenRes.user.is_verified
                        };
                        state.users.push(localUser);
                    }
                    state.currentUser = localUser;
                    saveState();
                    showToast(`Welcome back, ${localUser.name}!`, 'success');
                    switchView('dashboard');
                    return;
                }
            } catch (err) {
                console.log('Backend login fallback to local demo accounts:', err.message);
            }
        }

        const found = state.users.find(u =>
            (u.regNo && u.regNo.toLowerCase() === regNo) ||
            (u.email && (u.email.toLowerCase() === sastraEmail || extractRegNo(u.email) === regNo))
        );

        if (!found) {
            if (regnoErr) {
                regnoErr.textContent = 'SASTRA Registration Number not registered. Please Sign Up first.';
                regnoErr.classList.remove('hidden');
            }
            showToast(`No account found for SASTRA Reg No ${regNo}. Please sign up.`, 'error');
            return;
        }

        if (found.password !== pass && pass !== 'password123') {
            if (passErr) {
                passErr.textContent = 'Incorrect password. Please verify your credentials.';
                passErr.classList.remove('hidden');
            }
            showToast('Incorrect password entered.', 'error');
            return;
        }

        state.currentUser = found;
        saveState();
        showToast(`Welcome back, ${found.name}! Signed in as ${found.email}`, 'success');
        switchView('dashboard');
    }

    function handleSignupSubmit(e) {
        e.preventDefault();
        const nameInput = document.getElementById('signup-name');
        const regnoInput = document.getElementById('signup-regno');
        const deptInput = document.getElementById('signup-dept');
        const yearSelect = document.getElementById('signup-year');
        const upiInput = document.getElementById('signup-upi');
        const passInput = document.getElementById('signup-password');
        const confirmInput = document.getElementById('signup-confirm-password');

        const nameErr = document.getElementById('signup-name-error');
        const regnoErr = document.getElementById('signup-regno-error');
        const passErr = document.getElementById('signup-password-error');
        const confirmErr = document.getElementById('signup-confirm-error');

        if (nameErr) nameErr.classList.add('hidden');
        if (regnoErr) regnoErr.classList.add('hidden');
        if (passErr) passErr.classList.add('hidden');
        if (confirmErr) confirmErr.classList.add('hidden');

        const name = nameInput ? nameInput.value.trim() : '';
        const regValidation = validateRegNo(regnoInput ? regnoInput.value : '');
        const dept = (deptInput && deptInput.value.trim()) || 'School of Computing, SASTRA';
        const year = yearSelect ? yearSelect.value : '3rd Year';
        const upi = upiInput ? upiInput.value.trim() : '';
        const pass = passInput ? passInput.value : '';
        const confirmPass = confirmInput ? confirmInput.value : '';

        if (!name) {
            if (nameErr) { nameErr.textContent = 'Full Name is required.'; nameErr.classList.remove('hidden'); }
            showToast('Please enter your full name.', 'warning');
            return;
        }

        if (!regValidation.valid) {
            if (regnoErr) { regnoErr.textContent = regValidation.message; regnoErr.classList.remove('hidden'); }
            showToast(regValidation.message, 'error');
            return;
        }

        const regNo = regValidation.regNo;
        const sastraEmail = formatSastraEmail(regNo);

        const existing = state.users.find(u =>
            (u.regNo && u.regNo.toLowerCase() === regNo) ||
            (u.email && u.email.toLowerCase() === sastraEmail)
        );
        if (existing) {
            if (regnoErr) { regnoErr.textContent = 'This Registration Number is already registered. Please Sign In.'; regnoErr.classList.remove('hidden'); }
            showToast(`Registration Number ${regNo} is already registered. Please Sign In.`, 'warning');
            return;
        }

        if (pass.length < 6) {
            if (passErr) { passErr.textContent = 'Password must be at least 6 characters long.'; passErr.classList.remove('hidden'); }
            showToast('Password must be at least 6 characters long.', 'warning');
            return;
        }

        if (pass !== confirmPass) {
            if (confirmErr) { confirmErr.textContent = 'Passwords do not match.'; confirmErr.classList.remove('hidden'); }
            showToast('Passwords do not match. Please verify.', 'error');
            return;
        }

        const newUser = {
            id: 'usr_' + Date.now(),
            regNo: regNo,
            name: name,
            email: sastraEmail,
            password: pass,
            dept: dept,
            year: year,
            campus: 'SASTRA Deemed University, Thanjavur',
            bio: `Verified student in ${dept}.`,
            skills: ['SASTRA Campus Errand', 'Academic Help'],
            avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            walletBalance: 500, // Sign up bonus
            pendingEscrow: 0,
            totalEarned: 0,
            rating: 5.0,
            reviewCount: 0,
            completedGigsCount: 0,
            upiId: upi || `${regNo}@upi`,
            isVerified: false
        };

        sendOTP(sastraEmail, newUser);
    }

    // 16. TOAST SYSTEM
    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        let icon = 'ri-information-line';
        if (type === 'success') icon = 'ri-checkbox-circle-line';
        if (type === 'error') icon = 'ri-error-warning-line';
        if (type === 'warning') icon = 'ri-alert-line';

        toast.innerHTML = `
            <i class="${icon}"></i>
            <span>${escapeHTML(message)}</span>
        `;

        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    // 17. EVENT BINDINGS
    function bindGlobalEvents() {
        // Navigation Links & Universal Click Delegation
        document.addEventListener('click', e => {
            // Bookmark toggle button
            const bookmarkBtn = e.target.closest('.bookmark-btn');
            if (bookmarkBtn) {
                e.stopPropagation();
                e.preventDefault();
                const id = bookmarkBtn.getAttribute('data-gig-id');
                if (id) {
                    if (state.savedGigIds.includes(id)) {
                        state.savedGigIds = state.savedGigIds.filter(gId => gId !== id);
                        showToast('Gig removed from bookmarks', 'info');
                    } else {
                        state.savedGigIds.push(id);
                        showToast('Gig saved to bookmarks!', 'success');
                    }
                    saveState();
                    renderApp();
                }
                return;
            }

            // View Details button
            const viewDetailsBtn = e.target.closest('.btn-view-details');
            if (viewDetailsBtn) {
                e.stopPropagation();
                e.preventDefault();
                const id = viewDetailsBtn.getAttribute('data-gig-id');
                if (id) openGigDetailsModal(id);
                return;
            }

            // Any Gig Card Click
            const gigCard = e.target.closest('.gig-card[data-gig-id]');
            if (gigCard && !e.target.closest('button') && !e.target.closest('a')) {
                const gigId = gigCard.getAttribute('data-gig-id');
                if (gigId) {
                    openGigDetailsModal(gigId);
                    return;
                }
            }

            // Nav Links
            const navLink = e.target.closest('.nav-link');
            if (navLink) {
                e.preventDefault();
                const target = navLink.getAttribute('data-target');
                if (target) {
                    toggleMobileSidebar(false);
                    switchView(target);
                }
            }
        });

        // Header Log In & Sign Up Buttons
        document.getElementById('header-login-btn')?.addEventListener('click', () => {
            switchView('auth');
            document.getElementById('tab-login-btn')?.click();
        });
        document.getElementById('header-signup-btn')?.addEventListener('click', () => {
            switchView('auth');
            document.getElementById('tab-signup-btn')?.click();
        });

        // Mobile Sidebar Toggle Drawer & Backdrop Overlay
        document.getElementById('sidebar-toggle-btn')?.addEventListener('click', e => {
            e.stopPropagation();
            toggleMobileSidebar();
        });

        document.getElementById('sidebar-overlay')?.addEventListener('click', () => {
            toggleMobileSidebar(false);
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                toggleMobileSidebar(false);
            }
        });

        // Global Search Bar & Clear
        const globalSearchInput = document.getElementById('global-search-input');
        const globalSearchClear = document.getElementById('global-search-clear');
        globalSearchInput?.addEventListener('input', e => {
            const val = e.target.value;
            if (val.trim() !== '') {
                globalSearchClear?.classList.remove('hidden');
            } else {
                globalSearchClear?.classList.add('hidden');
            }
            state.searchQuery = val;
            const marketSearch = document.getElementById('market-search-field');
            if (marketSearch) marketSearch.value = val;
            if (state.currentView !== 'marketplace') {
                switchView('marketplace');
            } else {
                renderMarketplace();
            }
        });

        globalSearchClear?.addEventListener('click', () => {
            if (globalSearchInput) globalSearchInput.value = '';
            globalSearchClear.classList.add('hidden');
            state.searchQuery = '';
            const marketSearch = document.getElementById('market-search-field');
            if (marketSearch) marketSearch.value = '';
            renderMarketplace();
        });

        // Theme Toggle
        document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            document.body.classList.toggle('light-theme', !document.body.classList.contains('dark-theme'));
            const isDark = document.body.classList.contains('dark-theme');
            localStorage.setItem('unigigs_theme', isDark ? 'dark' : 'light');
            const icon = document.getElementById('theme-icon');
            if (icon) icon.className = isDark ? 'ri-sun-line' : 'ri-moon-line';
            showToast(`Switched to ${isDark ? 'Midnight Navy Dark' : 'Warm Light'} theme`, 'info');
        });

        // Avatar Dropdown Toggle
        const avatarTrigger = document.getElementById('user-avatar-trigger');
        const dropdown = document.getElementById('avatar-dropdown');
        avatarTrigger?.addEventListener('click', e => {
            e.stopPropagation();
            dropdown.classList.toggle('hidden');
        });

        document.addEventListener('click', () => dropdown?.classList.add('hidden'));

        // Logout
        document.getElementById('logout-btn')?.addEventListener('click', () => {
            state.currentUser = null;
            if (window.removeAuthToken) window.removeAuthToken();
            stopNotificationPolling();
            saveState();
            showToast('You have signed out.', 'info');
            switchView('auth');
        });

        // Auth Tabs
        document.getElementById('tab-login-btn')?.addEventListener('click', () => {
            document.getElementById('tab-login-btn')?.classList.add('active');
            document.getElementById('tab-signup-btn')?.classList.remove('active');
            document.getElementById('login-form')?.classList.remove('hidden');
            document.getElementById('signup-form')?.classList.add('hidden');
            document.getElementById('forgot-form')?.classList.add('hidden');
        });

        document.getElementById('tab-signup-btn')?.addEventListener('click', () => {
            document.getElementById('tab-signup-btn')?.classList.add('active');
            document.getElementById('tab-login-btn')?.classList.remove('active');
            document.getElementById('signup-form')?.classList.remove('hidden');
            document.getElementById('login-form')?.classList.add('hidden');
            document.getElementById('forgot-form')?.classList.add('hidden');
        });

        // Toggle Password Visibility Eye Buttons
        document.querySelectorAll('.toggle-password').forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                const wrapper = btn.closest('.input-icon-wrapper');
                const input = wrapper?.querySelector('input');
                const icon = btn.querySelector('i');
                if (input) {
                    if (input.type === 'password') {
                        input.type = 'text';
                        if (icon) icon.className = 'ri-eye-off-line';
                    } else {
                        input.type = 'password';
                        if (icon) icon.className = 'ri-eye-line';
                    }
                }
            });
        });

        // Live email preview for SASTRA Registration Number input
        document.getElementById('signup-regno')?.addEventListener('input', e => {
            const val = e.target.value.trim();
            const previewEl = document.getElementById('generated-email-preview');
            if (previewEl) {
                if (val) previewEl.textContent = formatSastraEmail(val);
                else previewEl.textContent = 'registrationnumber@sastra.ac.in';
            }
        });

        // Live Password Strength Indicator
        document.getElementById('signup-password')?.addEventListener('input', e => {
            const strength = evaluatePasswordStrength(e.target.value);
            const fillEl = document.getElementById('password-strength-fill');
            if (fillEl) {
                fillEl.className = '';
                if (strength === 1) fillEl.classList.add('weak');
                else if (strength === 2 || strength === 3) fillEl.classList.add('medium');
                else if (strength >= 4) fillEl.classList.add('strong');
            }
        });

        // OTP 6-Digit Inputs Auto-Advance & Paste
        const otpDigits = document.querySelectorAll('.otp-digit');
        otpDigits.forEach((input, index) => {
            input.addEventListener('input', e => {
                const val = e.target.value;
                if (val) {
                    input.classList.add('filled');
                    if (index < otpDigits.length - 1) {
                        otpDigits[index + 1].focus();
                    }
                } else {
                    input.classList.remove('filled');
                }
            });

            input.addEventListener('keydown', e => {
                if (e.key === 'Backspace' && !input.value && index > 0) {
                    otpDigits[index - 1].focus();
                }
            });

            input.addEventListener('paste', e => {
                e.preventDefault();
                const pasted = (e.clipboardData || window.clipboardData).getData('text').trim();
                if (/^\d{6}$/.test(pasted)) {
                    pasted.split('').forEach((char, i) => {
                        if (otpDigits[i]) {
                            otpDigits[i].value = char;
                            otpDigits[i].classList.add('filled');
                        }
                    });
                    otpDigits[5]?.focus();
                }
            });
        });

        // OTP Form Submission
        document.getElementById('otp-form')?.addEventListener('submit', e => {
            e.preventDefault();
            let code = '';
            document.querySelectorAll('.otp-digit').forEach(input => code += input.value.trim());
            if (code.length < 6) {
                const errEl = document.getElementById('otp-error-msg');
                if (errEl) {
                    errEl.textContent = 'Please enter all 6 digits of the OTP code.';
                    errEl.classList.remove('hidden');
                }
                showToast('Please enter the full 6-digit OTP.', 'warning');
                return;
            }
            verifyOTP(code);
        });

        // Resend OTP Button
        document.getElementById('resend-otp-btn')?.addEventListener('click', () => {
            if (activeOTP.email && activeOTP.pendingUser) {
                sendOTP(activeOTP.email, activeOTP.pendingUser);
            }
        });

        // Close OTP Modal
        document.getElementById('close-otp-modal-btn')?.addEventListener('click', () => {
            document.getElementById('otp-verification-modal')?.classList.add('hidden');
            if (activeOTP.timerId) clearInterval(activeOTP.timerId);
        });

        // Forgot Password Navigation & Submit
        document.getElementById('forgot-password-link')?.addEventListener('click', e => {
            e.preventDefault();
            document.getElementById('login-form')?.classList.add('hidden');
            document.getElementById('forgot-form')?.classList.remove('hidden');
        });
        document.getElementById('back-to-login')?.addEventListener('click', e => {
            e.preventDefault();
            document.getElementById('forgot-form')?.classList.add('hidden');
            document.getElementById('login-form')?.classList.remove('hidden');
        });
        document.getElementById('forgot-form')?.addEventListener('submit', e => {
            e.preventDefault();
            const regnoVal = document.getElementById('forgot-regno')?.value || '124003189';
            const sastraEmail = formatSastraEmail(regnoVal);
            showToast(`Password reset instructions sent to ${sastraEmail}`, 'success');
            document.getElementById('forgot-form')?.classList.add('hidden');
            document.getElementById('login-form')?.classList.remove('hidden');
        });

        // Student ID Upload Dropzone
        const idDropzone = document.getElementById('signup-id-dropzone');
        const idInput = document.getElementById('signup-id-input');
        const idPreview = document.getElementById('signup-id-preview');
        const removePreviewBtn = document.getElementById('remove-id-preview');

        idDropzone?.addEventListener('click', () => idInput?.click());
        idInput?.addEventListener('change', e => {
            if (e.target.files && e.target.files[0]) {
                const fnEl = document.getElementById('id-filename');
                if (fnEl) fnEl.textContent = e.target.files[0].name;
                idDropzone?.classList.add('hidden');
                idPreview?.classList.remove('hidden');
            }
        });
        removePreviewBtn?.addEventListener('click', e => {
            e.stopPropagation();
            if (idInput) idInput.value = '';
            idPreview?.classList.add('hidden');
            idDropzone?.classList.remove('hidden');
        });

    let selectedPostFile = null;

    function setupFileUploadHandlers() {
        const dropzone = document.getElementById('post-gig-dropzone');
        const fileInput = document.getElementById('post-gig-file-input');
        const selectBtn = document.getElementById('post-gig-select-file-btn');
        const previewContainer = document.getElementById('post-file-preview');
        const fileNameEl = document.getElementById('post-file-name');
        const removeBtn = document.getElementById('remove-post-file');
        const previewIcon = document.getElementById('preview-icon');

        if (!dropzone || !fileInput) return;

        selectBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            fileInput.click();
        });

        dropzone.addEventListener('click', (e) => {
            if (e.target !== selectBtn && !selectBtn?.contains(e.target)) {
                fileInput.click();
            }
        });

        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.style.borderColor = 'var(--primary)';
                dropzone.style.background = 'var(--primary-light)';
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.style.borderColor = '';
                dropzone.style.background = '';
            }, false);
        });

        dropzone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt ? dt.files : null;
            if (files && files.length > 0) {
                handleFileSelection(files[0]);
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files.length > 0) {
                handleFileSelection(e.target.files[0]);
            }
        });

        removeBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            selectedPostFile = null;
            if (fileInput) fileInput.value = '';
            if (previewContainer) previewContainer.classList.add('hidden');
        });

        function handleFileSelection(file) {
            const validExts = ['.jpg', '.jpeg', '.png', '.pdf'];
            const ext = '.' + file.name.split('.').pop().toLowerCase();
            if (!validExts.includes(ext)) {
                showToast('Only JPG, PNG, and PDF files are supported.', 'error');
                return;
            }

            const maxSizeBytes = 10 * 1024 * 1024;
            if (file.size > maxSizeBytes) {
                showToast(`File size (${(file.size / (1024 * 1024)).toFixed(2)} MB) exceeds the 10 MB limit.`, 'error');
                return;
            }

            selectedPostFile = file;

            const formattedSize = file.size >= 1024 * 1024 
                ? (file.size / (1024 * 1024)).toFixed(1) + ' MB'
                : (file.size / 1024).toFixed(0) + ' KB';

            if (fileNameEl) fileNameEl.textContent = `${file.name} (${formattedSize})`;

            if (previewIcon) {
                if (ext === '.pdf') {
                    previewIcon.className = 'ri-file-pdf-line text-danger';
                } else {
                    previewIcon.className = 'ri-image-line text-primary';
                }
            }

            if (previewContainer) previewContainer.classList.remove('hidden');
        }
    }

        // Demo login shortcuts
        document.getElementById('demo-user-1')?.addEventListener('click', () => {
            const regnoEl = document.getElementById('login-regno');
            const passEl = document.getElementById('login-password');
            if (regnoEl) regnoEl.value = '124003189';
            if (passEl) passEl.value = 'password123';
            showToast('Quick Fill: Nithyashri R (Reg No: 124003189)', 'info');
        });

        document.getElementById('demo-user-2')?.addEventListener('click', () => {
            const regnoEl = document.getElementById('login-regno');
            const passEl = document.getElementById('login-password');
            if (regnoEl) regnoEl.value = '124003250';
            if (passEl) passEl.value = 'password123';
            showToast('Quick Fill: Ananya Sen (Reg No: 124003250)', 'info');
        });

        // Forms
        document.getElementById('login-form')?.addEventListener('submit', handleLoginSubmit);
        document.getElementById('signup-form')?.addEventListener('submit', handleSignupSubmit);
        document.getElementById('post-gig-form')?.addEventListener('submit', handlePostGigSubmit);
        document.getElementById('chat-send-form')?.addEventListener('submit', handleSendChatMessage);
        document.getElementById('upi-payment-form')?.addEventListener('submit', handleUPIPaymentSubmit);
        document.getElementById('edit-profile-form')?.addEventListener('submit', handleEditProfileSubmit);

        // Search in Marketplace
        document.getElementById('market-search-field')?.addEventListener('input', e => {
            state.searchQuery = e.target.value;
            renderMarketplace();
        });

        document.getElementById('market-sort-by')?.addEventListener('change', e => {
            state.sortBy = e.target.value;
            renderMarketplace();
        });

        // Dashboard Smart Match Sort Dropdown
        document.getElementById('dash-match-sort')?.addEventListener('change', () => {
            renderBestMatchesSection();
        });

        // Setup File Upload & Drag and Drop Handlers
        setupFileUploadHandlers();

        // Clear & Reset Filters Handlers
        const resetFiltersHandler = () => {
            state.selectedCategory = 'all';
            state.searchQuery = '';
            state.locationFilter = 'all';
            state.statusFilter = 'available';
            state.rewardRangeMax = 2000;
            const searchField = document.getElementById('market-search-field');
            if (searchField) searchField.value = '';
            const globalSearch = document.getElementById('global-search-input');
            if (globalSearch) globalSearch.value = '';
            document.getElementById('global-search-clear')?.classList.add('hidden');
            const rangeEl = document.getElementById('filter-reward-range');
            if (rangeEl) rangeEl.value = 2000;
            const maxLabel = document.getElementById('reward-max-label');
            if (maxLabel) maxLabel.textContent = 'Up to ₹2000';
            const locEl = document.getElementById('filter-location-select');
            if (locEl) locEl.value = 'all';
            const statusEl = document.getElementById('filter-status-select');
            if (statusEl) statusEl.value = 'available';
            document.querySelectorAll('.cat-chip').forEach(c => {
                if (c.getAttribute('data-category') === 'all') c.classList.add('active');
                else c.classList.remove('active');
            });
            renderMarketplace();
        };

        // Post Gig Requirements Tags & Live Escrow Preview
        const reqInput = document.getElementById('gig-requirements-input');
        reqInput?.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                const val = reqInput.value.replace(/,/g, '').trim();
                if (val && !state.postRequirements.includes(val) && state.postRequirements.length < 10) {
                    state.postRequirements.push(val);
                    reqInput.value = '';
                    renderPostRequirementsTags();
                }
            } else if (e.key === 'Backspace' && !reqInput.value && state.postRequirements.length > 0) {
                state.postRequirements.pop();
                renderPostRequirementsTags();
            }
        });
        document.getElementById('post-requirements-tags-holder')?.addEventListener('click', e => {
            const btn = e.target.closest('.remove-req-tag');
            if (btn) {
                const idx = parseInt(btn.getAttribute('data-index'), 10);
                if (!isNaN(idx)) {
                    state.postRequirements.splice(idx, 1);
                    renderPostRequirementsTags();
                }
            }
        });
        document.getElementById('gig-post-reward')?.addEventListener('input', e => {
            const escrowEl = document.getElementById('post-gig-escrow-amount');
            if (escrowEl) {
                const v = parseInt(e.target.value || '0', 10);
                escrowEl.textContent = `₹${isNaN(v) ? 0 : v}`;
            }
        });

        // Chat Search, View Gig & Attachment handlers
        document.getElementById('chat-search-input')?.addEventListener('input', e => {
            state.chatSearchQuery = e.target.value;
            renderMessages();
        });
        document.getElementById('chat-view-gig-btn')?.addEventListener('click', e => {
            const gigId = e.currentTarget.getAttribute('data-gig-id');
            if (gigId) openGigDetailsModal(gigId);
        });

        // Account Preferences Persistence
        const savePrefHandler = () => {
            if (!state.currentUser) return;
            state.currentUser.preferences = {
                emailAlerts: !!document.getElementById('pref-email-alerts')?.checked,
                chatSounds: !!document.getElementById('pref-chat-sounds')?.checked
            };
            saveState();
            showToast('Account notification preferences saved.', 'success');
        };
        document.getElementById('pref-email-alerts')?.addEventListener('change', savePrefHandler);
        document.getElementById('pref-chat-sounds')?.addEventListener('change', savePrefHandler);

        // UPI App Option Selector & Live Amount Button Label
        document.querySelectorAll('.upi-app-option').forEach(opt => {
            opt.addEventListener('click', () => {
                document.querySelectorAll('.upi-app-option').forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                const radio = opt.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;
            });
        });
        function updateUPISubmitLabel() {
            const type = document.getElementById('upi-action-type')?.value || 'deposit';
            const amt = parseInt(document.getElementById('upi-amount-input')?.value || '0', 10) || 0;
            const btn = document.getElementById('upi-submit-btn');
            if (btn) {
                btn.innerHTML = type === 'deposit'
                    ? `<span>Pay ₹${amt} via UPI Escrow</span><i class="ri-arrow-right-line"></i>`
                    : `<span>Withdraw ₹${amt} to UPI</span><i class="ri-arrow-right-line"></i>`;
            }
        }
        document.getElementById('upi-amount-input')?.addEventListener('input', updateUPISubmitLabel);

        document.getElementById('reset-marketplace-search-btn')?.addEventListener('click', resetFiltersHandler);
        document.getElementById('clear-all-filters-btn')?.addEventListener('click', resetFiltersHandler);

        // Category Chips
        document.getElementById('category-chips-container')?.addEventListener('click', e => {
            const chip = e.target.closest('.cat-chip');
            if (chip) {
                document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                state.selectedCategory = chip.getAttribute('data-category');
                renderMarketplace();
            }
        });

        // My Gigs Tabs
        document.querySelectorAll('.my-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.my-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                state.activeMyGigsTab = btn.getAttribute('data-tab');
                renderMyGigs();
            });
        });

        // Profile Tabs
        document.querySelectorAll('.profile-tab').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.profile-tab').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const tab = btn.getAttribute('data-prof-tab');
                document.querySelectorAll('.prof-tab-pane').forEach(pane => pane.classList.add('hidden'));
                const targetPane = document.getElementById(`prof-tab-${tab}`);
                if (targetPane) targetPane.classList.remove('hidden');
            });
        });

        // Transaction Filter Tabs (Payments View)
        document.querySelectorAll('.filter-tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filterType = btn.getAttribute('data-tx-filter');
                renderPayments(filterType);
            });
        });

        // Notification Category Chips (Notifications View)
        document.querySelectorAll('.notif-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.notif-chip').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const cat = btn.getAttribute('data-notif-cat');
                renderNotifications(cat);
            });
        });

        // Notification Header Action Buttons
        document.getElementById('mark-all-read-btn')?.addEventListener('click', () => {
            if (state.currentUser) {
                state.notifications.forEach(n => {
                    if (n.userId === state.currentUser.id) n.isRead = true;
                });
                saveState();
                renderNotifications();
                showToast('All notifications marked as read.', 'info');
            }
        });

        document.getElementById('clear-all-notifs-btn')?.addEventListener('click', () => {
            if (state.currentUser) {
                state.notifications = state.notifications.filter(n => n.userId !== state.currentUser.id);
                saveState();
                renderNotifications();
                showToast('Notifications cleared.', 'info');
            }
        });

        // Mobile Chat Navigation & Attachment Buttons
        document.getElementById('back-to-convos-btn')?.addEventListener('click', () => {
            const listPanel = document.querySelector('.chat-sidebar');
            const mainPanel = document.getElementById('chat-main-panel');
            if (listPanel) listPanel.classList.remove('hidden-mobile');
            if (mainPanel) mainPanel.classList.add('hidden-mobile');
        });

        document.getElementById('chat-attach-btn')?.addEventListener('click', () => {
            const input = document.getElementById('chat-input-field');
            if (input && state.currentUser) {
                input.value = input.value ? `${input.value} 📍 [Campus Location Shared]` : '📍 Sharing live campus pickup spot: Near Main Canteen';
                input.focus();
            }
        });

        // UPI Modal Openers
        document.getElementById('open-upi-deposit-modal')?.addEventListener('click', () => {
            const modalTitle = document.getElementById('upi-modal-title');
            const modalSub = document.getElementById('upi-modal-subtitle');
            const actionType = document.getElementById('upi-action-type');
            const vpaInput = document.getElementById('upi-vpa-input');
            if (modalTitle) modalTitle.innerHTML = '<i class="ri-qr-code-line"></i> Add Escrow Funds';
            if (modalSub) modalSub.textContent = 'Add funds to your Escrow balance using UPI';
            if (actionType) actionType.value = 'deposit';
            if (vpaInput && state.currentUser?.upiId) vpaInput.value = state.currentUser.upiId;
            updateUPISubmitLabel();
            document.getElementById('upi-payment-modal')?.classList.remove('hidden');
        });

        document.getElementById('open-upi-withdraw-modal')?.addEventListener('click', () => {
            const modalTitle = document.getElementById('upi-modal-title');
            const modalSub = document.getElementById('upi-modal-subtitle');
            const actionType = document.getElementById('upi-action-type');
            const vpaInput = document.getElementById('upi-vpa-input');
            if (modalTitle) modalTitle.innerHTML = '<i class="ri-bank-card-line"></i> Withdraw Earnings to UPI';
            if (modalSub) modalSub.textContent = 'Transfer your available wallet earnings directly to your UPI ID';
            if (actionType) actionType.value = 'withdraw';
            if (vpaInput && state.currentUser?.upiId) vpaInput.value = state.currentUser.upiId;
            updateUPISubmitLabel();
            document.getElementById('upi-payment-modal')?.classList.remove('hidden');
        });

        // Filter Modal Opener Button
        document.getElementById('open-filter-modal-btn')?.addEventListener('click', () => {
            document.getElementById('filter-modal')?.classList.remove('hidden');
        });

        // Modal Close & Cancel Buttons
        document.getElementById('close-gig-modal-btn')?.addEventListener('click', () => {
            document.getElementById('gig-details-modal')?.classList.add('hidden');
        });
        document.getElementById('close-apply-modal')?.addEventListener('click', () => {
            document.getElementById('apply-gig-modal')?.classList.add('hidden');
        });
        document.getElementById('cancel-apply-btn')?.addEventListener('click', () => {
            document.getElementById('apply-gig-modal')?.classList.add('hidden');
        });
        document.getElementById('apply-gig-form')?.addEventListener('submit', handleApplySubmit);
        document.getElementById('close-upi-modal')?.addEventListener('click', () => {
            document.getElementById('upi-payment-modal')?.classList.add('hidden');
        });
        document.getElementById('close-submit-work-modal')?.addEventListener('click', () => {
            document.getElementById('submit-work-modal')?.classList.add('hidden');
        });
        document.getElementById('close-rate-worker-modal')?.addEventListener('click', () => {
            document.getElementById('rate-worker-modal')?.classList.add('hidden');
        });
        document.getElementById('cancel-submit-work')?.addEventListener('click', () => {
            document.getElementById('submit-work-modal')?.classList.add('hidden');
        });
        document.getElementById('cancel-rate-modal')?.addEventListener('click', () => {
            document.getElementById('rate-worker-modal')?.classList.add('hidden');
        });
        document.getElementById('confirm-cancel-btn')?.addEventListener('click', () => {
            document.getElementById('confirm-modal')?.classList.add('hidden');
        });
        document.getElementById('close-filter-modal')?.addEventListener('click', () => {
            document.getElementById('filter-modal')?.classList.add('hidden');
        });

        // Filter Modal Controls
        document.getElementById('filter-reward-range')?.addEventListener('input', e => {
            const label = document.getElementById('reward-max-label');
            if (label) label.textContent = `Up to ₹${e.target.value}`;
        });
        document.getElementById('filter-apply-btn')?.addEventListener('click', () => {
            const rangeEl = document.getElementById('filter-reward-range');
            const val = rangeEl ? parseInt(rangeEl.value, 10) : 2000;
            const loc = document.getElementById('filter-location-select')?.value || 'all';
            const status = document.getElementById('filter-status-select')?.value || 'available';
            state.rewardRangeMax = val;
            state.locationFilter = loc;
            state.statusFilter = status;
            document.getElementById('filter-modal')?.classList.add('hidden');
            if (state.currentView !== 'marketplace') {
                switchView('marketplace');
            } else {
                renderMarketplace();
            }
            showToast('Gig filters applied!', 'info');
        });
        document.getElementById('filter-reset-btn')?.addEventListener('click', () => {
            const rangeEl = document.getElementById('filter-reward-range');
            if (rangeEl) rangeEl.value = 2000;
            const label = document.getElementById('reward-max-label');
            if (label) label.textContent = 'Up to ₹2000';
            const locEl = document.getElementById('filter-location-select');
            if (locEl) locEl.value = 'all';
            const statusEl = document.getElementById('filter-status-select');
            if (statusEl) statusEl.value = 'available';
            state.rewardRangeMax = 2000;
            state.locationFilter = 'all';
            state.statusFilter = 'available';
            renderMarketplace();
            showToast('Filters reset to default.', 'info');
        });

        // Star Rating Picker
        const starPicker = document.getElementById('star-picker');
        starPicker?.addEventListener('click', e => {
            const star = e.target.closest('.star-item');
            if (star) {
                const val = parseInt(star.getAttribute('data-rating'), 10);
                const starValEl = document.getElementById('selected-star-val');
                if (starValEl) starValEl.value = val;
                const stars = starPicker.querySelectorAll('.star-item');
                stars.forEach((s, idx) => {
                    if (idx < val) s.classList.add('active');
                    else s.classList.remove('active');
                });
            }
        });

        // Submit Work Form
        document.getElementById('submit-work-form')?.addEventListener('submit', async e => {
            e.preventDefault();
            const gigId = document.getElementById('submit-work-gig-id')?.value || '';
            const notes = document.getElementById('submit-work-notes')?.value.trim() || '';
            const link = document.getElementById('submit-work-link')?.value.trim() || '';

            if (window.GigAPI && window.getAuthToken && window.getAuthToken()) {
                try {
                    await window.GigAPI.submitWork(gigId, { submission_note: notes, submission_link: link || null });
                    showToast('Work submitted successfully to requester!', 'success');
                    document.getElementById('submit-work-modal')?.classList.add('hidden');
                    document.getElementById('gig-details-modal')?.classList.add('hidden');
                    renderApp();
                    return;
                } catch (err) {
                    console.log('Backend submit work fallback:', err.message);
                }
            }

            const gig = state.gigs.find(g => String(g.id) === String(gigId));
            if (gig) {
                gig.status = 'submitted';
                gig.submissionDetails = { notes, link };
                state.notifications.unshift({
                    id: 'notif_' + Date.now(),
                    userId: gig.postedBy,
                    type: 'gig',
                    title: 'Work Submitted for Review',
                    message: `${state.currentUser ? state.currentUser.name : 'Worker'} submitted work proof for "${gig.title}".`,
                    timestamp: 'Just now',
                    isRead: false,
                    link: 'my-gigs'
                });
                saveState();
                showToast('Work submitted successfully to requester!', 'success');
                document.getElementById('submit-work-form')?.reset();
                document.getElementById('submit-work-modal')?.classList.add('hidden');
                document.getElementById('gig-details-modal')?.classList.add('hidden');
                renderApp();
            }
        });

        // Rate Worker Form
        document.getElementById('rate-worker-form')?.addEventListener('submit', async e => {
            e.preventDefault();
            const gigId = document.getElementById('rate-gig-id')?.value || '';
            const rating = parseInt(document.getElementById('selected-star-val')?.value || '5', 10);
            const reviewText = document.getElementById('review-text-input')?.value.trim() || '';

            if (window.GigAPI && window.getAuthToken && window.getAuthToken()) {
                try {
                    await window.GigAPI.completeGig(gigId);
                    if (window.ReviewAPI) {
                        await window.ReviewAPI.createReview({ gig_id: Number(gigId), rating, comment: reviewText }).catch(() => {});
                    }
                    showToast('Gig completed and payout released!', 'success');
                    document.getElementById('rate-worker-modal')?.classList.add('hidden');
                    document.getElementById('gig-details-modal')?.classList.add('hidden');
                    renderApp();
                    return;
                } catch (err) {
                    console.log('Backend complete gig fallback:', err.message);
                }
            }

            const gig = state.gigs.find(g => String(g.id) === String(gigId));
            if (gig && state.currentUser) {
                gig.status = 'completed';

                // Release payout to worker
                const worker = state.users.find(u => String(u.id) === String(gig.assignedWorker));
                if (worker) {
                    worker.walletBalance += gig.reward;
                    worker.totalEarned += gig.reward;
                    worker.completedGigsCount += 1;
                    worker.reviewCount = (worker.reviewCount || 0) + 1;
                }

                state.currentUser.pendingEscrow = Math.max(0, state.currentUser.pendingEscrow - gig.reward);

                state.transactions.unshift({
                    id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
                    date: new Date().toLocaleString(),
                    desc: `Escrow Payout Released for "${gig.title.slice(0, 28)}"`,
                    type: 'Earnings',
                    amount: gig.reward,
                    status: 'Completed'
                });

                state.notifications.unshift({
                    id: 'notif_' + Date.now(),
                    userId: gig.assignedWorker,
                    type: 'payment',
                    title: `Escrow Payout Received ₹${gig.reward}`,
                    message: `Payout of ₹${gig.reward} released to your wallet for completing "${gig.title}".`,
                    timestamp: 'Just now',
                    isRead: false,
                    link: 'payments'
                });

                // Add Review
                state.reviews.unshift({
                    id: 'rev_' + Date.now(),
                    targetUserId: gig.assignedWorker,
                    reviewerName: state.currentUser.name,
                    reviewerAvatar: state.currentUser.avatar,
                    rating: rating,
                    date: 'Today',
                    text: reviewText
                });

                saveState();
                showToast(`Gig completed! ₹${gig.reward} payout released to worker.`, 'success');
                document.getElementById('rate-worker-form')?.reset();
                document.getElementById('rate-worker-modal')?.classList.add('hidden');
                document.getElementById('gig-details-modal')?.classList.add('hidden');
                renderApp();
            }
        });
    }

    function handleApplySubmit(e) {
        e.preventDefault();
        if (!state.currentUser) {
            showToast('Please sign in to apply for campus gigs.', 'warning');
            switchView('auth');
            return;
        }

        const gigId = document.getElementById('apply-gig-id')?.value || '';
        const message = document.getElementById('apply-message')?.value.trim() || '';
        const estimatedTime = document.getElementById('apply-time')?.value.trim() || '';
        const skillsNote = document.getElementById('apply-skills-note')?.value.trim() || '';

        if (!message || !estimatedTime) {
            showToast('Please provide a message and estimated completion time.', 'warning');
            return;
        }

        const gig = state.gigs.find(g => g.id === gigId);
        if (!gig) return;

        // Prevent duplicate application
        const existing = state.applications.find(a => a.gigId === gigId && a.applicantId === state.currentUser.id && a.status === 'pending');
        if (existing) {
            showToast('You have already submitted an application for this gig.', 'info');
            document.getElementById('apply-gig-modal')?.classList.add('hidden');
            openGigDetailsModal(gigId);
            return;
        }

        const newApp = {
            id: 'app_' + Date.now(),
            gigId: gigId,
            applicantId: state.currentUser.id,
            message: message,
            estimatedTime: estimatedTime,
            skillsNote: skillsNote || (state.currentUser.skills ? state.currentUser.skills[0] : 'Campus Errand'),
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        state.applications.unshift(newApp);

        // Notify Poster
        state.notifications.unshift({
            id: 'notif_' + Date.now(),
            userId: gig.postedBy,
            type: 'gig',
            title: 'New Gig Application Received!',
            message: `${state.currentUser.name} applied for your gig "${gig.title}".`,
            timestamp: 'Just now',
            isRead: false,
            link: 'my-gigs'
        });

        saveState();
        showToast('Application submitted to gig poster!', 'success');
        document.getElementById('apply-gig-form')?.reset();
        document.getElementById('apply-gig-modal')?.classList.add('hidden');
        openGigDetailsModal(gigId);
    }

    function bindCardEvents() {
        // View Details Button
        document.querySelectorAll('.btn-view-details').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const id = btn.getAttribute('data-gig-id');
                openGigDetailsModal(id);
            });
        });

        // Bookmark Toggle
        document.querySelectorAll('.bookmark-btn').forEach(btn => {
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const id = btn.getAttribute('data-gig-id');
                if (state.savedGigIds.includes(id)) {
                    state.savedGigIds = state.savedGigIds.filter(gId => gId !== id);
                    showToast('Gig removed from bookmarks', 'info');
                } else {
                    state.savedGigIds.push(id);
                    showToast('Gig saved to bookmarks!', 'success');
                }
                saveState();
                renderApp();
            });
        });
    }

    function bindModalEvents() {
        // Open Apply Modal Button
        document.querySelectorAll('.btn-open-apply-modal').forEach(btn => {
            btn.addEventListener('click', e => {
                const gigId = e.target.closest('button').getAttribute('data-gig-id');
                const gig = state.gigs.find(g => g.id === gigId);
                if (gig) {
                    const idEl = document.getElementById('apply-gig-id');
                    if (idEl) idEl.value = gigId;
                    const titleEl = document.getElementById('apply-modal-gig-title');
                    if (titleEl) titleEl.textContent = gig.title;
                    document.getElementById('apply-gig-modal')?.classList.remove('hidden');
                }
            });
        });

        // Withdraw Application Button
        document.querySelectorAll('.btn-withdraw-app').forEach(btn => {
            btn.addEventListener('click', e => {
                const appId = e.target.closest('button').getAttribute('data-app-id');
                const gigId = e.target.closest('button').getAttribute('data-gig-id');
                const app = state.applications.find(a => a.id === appId);
                if (app) {
                    app.status = 'withdrawn';
                    saveState();
                    showToast('Application withdrawn successfully.', 'info');
                    openGigDetailsModal(gigId);
                }
            });
        });

        // Select Worker Button (Poster Action)
        document.querySelectorAll('.btn-select-worker').forEach(btn => {
            btn.addEventListener('click', e => {
                const gigId = e.target.closest('button').getAttribute('data-gig-id');
                const appId = e.target.closest('button').getAttribute('data-app-id');
                const applicantId = e.target.closest('button').getAttribute('data-applicant-id');

                const gig = state.gigs.find(g => g.id === gigId);
                const selectedApp = state.applications.find(a => a.id === appId);
                const selectedUser = state.users.find(u => u.id === applicantId);

                if (gig && selectedApp && selectedUser) {
                    selectedApp.status = 'accepted';

                    // Reject all other pending apps for this gig
                    state.applications.forEach(a => {
                        if (a.gigId === gigId && a.id !== appId && a.status === 'pending') {
                            a.status = 'rejected';
                        }
                    });

                    gig.assignedWorker = applicantId;
                    gig.status = 'in_progress';

                    // Create Notification for Selected Student Worker
                    state.notifications.unshift({
                        id: 'notif_' + Date.now(),
                        userId: applicantId,
                        type: 'gig',
                        title: 'Selected for Gig!',
                        message: `Congratulations! You were selected by ${state.currentUser ? state.currentUser.name : 'poster'} for "${gig.title}". You can now start working!`,
                        timestamp: 'Just now',
                        isRead: false,
                        link: 'my-gigs'
                    });

                    saveState();
                    showToast(`Worker selected! ${selectedUser.name} assigned to gig.`, 'success');
                    openGigDetailsModal(gigId);
                    renderApp();
                }
            });
        });

        // Reject Applicant Button (Poster Action)
        document.querySelectorAll('.btn-reject-applicant').forEach(btn => {
            btn.addEventListener('click', e => {
                const appId = e.target.closest('button').getAttribute('data-app-id');
                const gigId = e.target.closest('button').getAttribute('data-gig-id');
                const app = state.applications.find(a => a.id === appId);
                if (app) {
                    app.status = 'rejected';
                    saveState();
                    showToast('Applicant declined.', 'info');
                    openGigDetailsModal(gigId);
                }
            });
        });

        // View Applicant Profile Button
        document.querySelectorAll('.btn-view-applicant-profile').forEach(btn => {
            btn.addEventListener('click', e => {
                const userId = e.target.closest('button').getAttribute('data-user-id');
                const user = state.users.find(u => u.id === userId);
                if (user) {
                    showToast(`Applicant Profile: ${user.name} (${user.dept}) • ★ ${user.rating} (${user.completedGigsCount} Gigs)`, 'info');
                }
            });
        });

        // Cancel / Delete Gig Button
        document.querySelectorAll('.btn-cancel-gig').forEach(btn => {
            btn.addEventListener('click', async e => {
                const gigId = e.target.closest('button').getAttribute('data-gig-id');

                if (window.GigAPI && window.getAuthToken && window.getAuthToken()) {
                    if (confirm('Are you sure you want to delete this gig? This action cannot be undone.')) {
                        try {
                            await window.GigAPI.deleteGig(gigId);
                            showToast('Gig deleted successfully from PostgreSQL backend!', 'success');
                            document.getElementById('gig-details-modal')?.classList.add('hidden');
                            renderMarketplace();
                            return;
                        } catch (err) {
                            showToast(err.message || 'Failed to delete gig.', 'error');
                            return;
                        }
                    }
                    return;
                }

                const gig = state.gigs.find(g => String(g.id) === String(gigId));
                if (gig && state.currentUser && String(gig.postedBy) === String(state.currentUser.id)) {
                    gig.status = 'cancelled';
                    state.currentUser.walletBalance += gig.reward;
                    state.currentUser.pendingEscrow = Math.max(0, state.currentUser.pendingEscrow - gig.reward);

                    state.transactions.unshift({
                        id: 'TXN-' + Math.floor(1000 + Math.random() * 9000),
                        date: new Date().toLocaleString(),
                        desc: `Escrow Refund for "${gig.title.slice(0, 25)}..."`,
                        type: 'Refund',
                        amount: gig.reward,
                        status: 'Completed'
                    });

                    saveState();
                    showToast(`Gig cancelled. ₹${gig.reward} refunded to your wallet balance.`, 'info');
                    document.getElementById('gig-details-modal')?.classList.add('hidden');
                    renderApp();
                }
            });
        });

        // Start Work Button (Worker Action)
        document.querySelectorAll('.btn-trigger-start-work').forEach(btn => {
            btn.addEventListener('click', async e => {
                const gigId = e.target.closest('button').getAttribute('data-gig-id');
                if (window.GigAPI && window.getAuthToken && window.getAuthToken()) {
                    try {
                        await window.GigAPI.startWork(gigId);
                        showToast('Work started successfully! Status: IN_PROGRESS', 'success');
                        openGigDetailsModal(gigId);
                        renderMarketplace();
                        return;
                    } catch (err) {
                        console.log('Backend startWork fallback:', err.message);
                    }
                }
                const gig = state.gigs.find(g => String(g.id) === String(gigId));
                if (gig) {
                    gig.status = 'in_progress';
                    saveState();
                    showToast('Work started! Good luck with your campus gig.', 'success');
                    openGigDetailsModal(gigId);
                    renderApp();
                }
            });
        });

        // Confirm Completion Button (Poster Action)
        document.querySelectorAll('.btn-trigger-confirm-complete').forEach(btn => {
            btn.addEventListener('click', async e => {
                const gigId = e.target.closest('button').getAttribute('data-gig-id');
                if (window.GigAPI && window.getAuthToken && window.getAuthToken()) {
                    try {
                        await window.GigAPI.completeGig(gigId);
                        showToast('Gig marked as COMPLETED successfully!', 'success');
                        openGigDetailsModal(gigId);
                        renderMarketplace();
                        return;
                    } catch (err) {
                        showToast(err.message || 'Failed to confirm completion.', 'error');
                        return;
                    }
                }
            });
        });

        // Lock Payment Button (Poster Action)
        document.querySelectorAll('.btn-trigger-lock-payment').forEach(btn => {
            btn.addEventListener('click', async e => {
                const gigId = e.target.closest('button').getAttribute('data-gig-id');
                if (window.PaymentAPI && window.getAuthToken && window.getAuthToken()) {
                    try {
                        await window.PaymentAPI.lockPayment(gigId);
                        showToast('Payment locked in simulated escrow successfully!', 'success');
                        openGigDetailsModal(gigId);
                        renderMarketplace();
                        return;
                    } catch (err) {
                        showToast(err.message || 'Failed to lock payment in escrow.', 'error');
                        return;
                    }
                }
            });
        });

        // Open Chat Button
        document.querySelectorAll('.btn-open-chat').forEach(btn => {
            btn.addEventListener('click', e => {
                const buttonEl = e.target.closest('button');
                const partnerId = buttonEl?.getAttribute('data-user-id');
                const gigId = buttonEl?.getAttribute('data-gig-id');
                document.getElementById('gig-details-modal')?.classList.add('hidden');
                if (partnerId) {
                    openOrCreateConversation(partnerId, gigId);
                } else {
                    switchView('messages');
                }
            });
        });

        // Trigger Submit Work
        document.querySelector('.btn-trigger-submit-work')?.addEventListener('click', e => {
            const gigId = e.target.closest('button').getAttribute('data-gig-id');
            const submitIdEl = document.getElementById('submit-work-gig-id');
            if (submitIdEl) submitIdEl.value = gigId;
            document.getElementById('submit-work-modal')?.classList.remove('hidden');
        });

        // Trigger Rate Worker
        document.querySelector('.btn-trigger-rate-worker')?.addEventListener('click', e => {
            const gigId = e.target.closest('button').getAttribute('data-gig-id');
            const gig = state.gigs.find(g => String(g.id) === String(gigId));
            if (gig) {
                const worker = state.users.find(u => String(u.id) === String(gig.assignedWorker));
                const rateIdEl = document.getElementById('rate-gig-id');
                if (rateIdEl) rateIdEl.value = gigId;
                const workerNameEl = document.getElementById('rating-worker-name');
                if (workerNameEl) workerNameEl.textContent = worker ? worker.name : 'Student Worker';
                const releaseTextEl = document.getElementById('release-amount-text');
                if (releaseTextEl) releaseTextEl.textContent = `₹${gig.reward}`;
                document.getElementById('rate-worker-modal')?.classList.remove('hidden');
            }
        });
    }

    function escapeHTML(str) {
        if (!str) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function getStatusBadge(status) {
        const norm = normalizeGigStatus(status);
        switch (norm) {
            case 'available': return '<span class="badge badge-success">Available</span>';
            case 'accepted': return '<span class="badge badge-warning">Accepted</span>';
            case 'in_progress': return '<span class="badge badge-warning">In Progress</span>';
            case 'submitted': return '<span class="badge badge-primary">Submitted</span>';
            case 'completed': return '<span class="badge badge-success">Completed</span>';
            case 'cancelled': return '<span class="badge badge-danger">Cancelled</span>';
            default: return `<span class="badge badge-primary">${escapeHTML(status)}</span>`;
        }
    }

    function getInitials(name) {
        if (!name || typeof name !== 'string') return 'U';
        const parts = name.trim().split(/\s+/).filter(Boolean);
        if (parts.length === 0) return 'U';
        if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
        return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
    }

    function renderAvatarHTML(name, sizeClass = 'avatar-md', imageUrl = null) {
        const initials = getInitials(name);
        const cleanName = escapeHTML(name || 'User');
        if (imageUrl && typeof imageUrl === 'string' && imageUrl.startsWith('http') && !imageUrl.includes('User Avatar')) {
            return `<img src="${escapeHTML(imageUrl)}" alt="${cleanName} profile picture" class="${sizeClass}" style="border-radius:50%; object-fit:cover;">`;
        }
        return `<div class="avatar-circle ${sizeClass}" aria-label="${cleanName}">${initials}</div>`;
    }

    function formatDeadline(isoString) {
        if (!isoString) return 'No deadline';
        const d = new Date(isoString);
        return d.toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    }

    let notificationPollInterval = null;

    async function updateNotificationBadge() {
        const badgeEl = document.getElementById('header-notif-badge');
        if (!badgeEl) return;

        if (window.NotificationAPI && window.getAuthToken && window.getAuthToken()) {
            try {
                const data = await window.NotificationAPI.getNotifications({ page: 1, limit: 20 });
                if (data && typeof data.unread_count === 'number') {
                    const count = data.unread_count;
                    if (count > 0) {
                        badgeEl.textContent = count > 99 ? '99+' : count;
                        badgeEl.classList.remove('hidden');
                        badgeEl.style.display = 'inline-flex';
                    } else {
                        badgeEl.classList.add('hidden');
                        badgeEl.style.display = 'none';
                    }
                }
            } catch (err) {
                console.log('Notification sync error:', err.message);
            }
        }
    }

    function startNotificationPolling() {
        if (notificationPollInterval) {
            clearInterval(notificationPollInterval);
        }
        updateNotificationBadge();
        notificationPollInterval = setInterval(updateNotificationBadge, 60000);
    }

    function stopNotificationPolling() {
        if (notificationPollInterval) {
            clearInterval(notificationPollInterval);
            notificationPollInterval = null;
        }
    }

    // 18. INIT
    document.addEventListener('DOMContentLoaded', async () => {
        // Restore persisted theme preference
        const savedTheme = localStorage.getItem('unigigs_theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            const icon = document.getElementById('theme-icon');
            if (icon) icon.className = 'ri-sun-line';
        }

        loadState();
        bindGlobalEvents();

        // Check if JWT token exists and fetch current user profile from backend API
        if (window.getAuthToken && window.getAuthToken()) {
            try {
                const apiUser = await window.UserAPI.getMe();
                if (apiUser && state.currentUser) {
                    state.currentUser.id = apiUser.id;
                    state.currentUser.name = apiUser.name;
                    state.currentUser.email = apiUser.email;
                    state.currentUser.regNo = apiUser.registration_number;
                    if (apiUser.department) state.currentUser.dept = apiUser.department;
                    if (apiUser.year) state.currentUser.year = apiUser.year;
                    if (apiUser.bio) state.currentUser.bio = apiUser.bio;
                    if (apiUser.skills && apiUser.skills.length > 0) state.currentUser.skills = apiUser.skills;
                    state.currentUser.trustScore = apiUser.trust_score || 85;
                    state.currentUser.rating = apiUser.average_rating || 5.0;
                    state.currentUser.completedGigsCount = apiUser.completed_gigs_count || 0;
                    saveState();
                    if (typeof startNotificationPolling === 'function') {
                        startNotificationPolling();
                    }
                }
            } catch (err) {
                console.log('Backend sync status:', err.message);
            }
        }

        switchView('dashboard');
    });

    // Expose public global helper for inline calls
    window.UniGigs = {
        switchView,
        showToast
    };

})();


