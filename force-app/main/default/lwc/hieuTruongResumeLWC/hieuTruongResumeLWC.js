import { LightningElement } from 'lwc';

export default class HieuTruongResumeLWC extends LightningElement {

    githubUrl ='https://github.com/whobert-ai/HieuTruongResumeRepo';

    stats = [
        { value: '15+', label: 'Years of Experience' },
        { value: '8', label: 'Professional Roles' },
        { value: '5', label: 'Salesforce Certifications' }
    ];

    professionalSummary =
        'Salesforce professional with 15+ years of experience ' +
        'designing scalable CRMs and implementing solutions ' +
        'across different industries. I specialize in translating ' +
        'complex business requirements into practical, secure, ' +
        'and scalable Salesforce solutions. My experience includes ' +
        'multi-org strategy, OmniStudio implementations, Apex ' +
        'frameworks, payment and document integrations, and CI/CD.';

    skills = [
        'Apex',
        'Lightning Web Components',
        'OmniStudio',
        'Financial Services Cloud',
        'Sales Cloud',
        'Service Cloud',
        'Experience Cloud',
        'Certinia PSA',
        'Certinia Accounting',
        'OmniScripts',
        'Integration Procedures',
        'Data Mappers',
        'FlexCards',
        'REST API',
        'SOAP API',
        'OAuth',
        'Named Credentials',
        'MuleSoft',
        'Chargent',
        'Braintree',
        'DocuSign',
        'Platform Events',
        'Batch Apex',
        'Salesforce Flow',
        'GitHub Actions',
        'CI/CD',
        'Security Architecture',
        'Data Modeling',
        'Solution Architecture'
    ];

    experience = [
        {
            id: 'experis',
            label: 'Experis | Principal Software Engineer',
            dates: 'May 2026 - Present',
            description:
                'Develop Salesforce insurance solutions using ' +
                'OmniStudio, Financial Services Cloud, Experience ' +
                'Cloud, Apex, and Lightning Web Components. ' +
                'Implement payment integrations, platform events, ' +
                'analytics tracking, and billing automation.'
        },
        {
            id: 'hylaine',
            label: 'Hylaine | Senior Salesforce Consultant & Practice Lead',
            dates: 'August 2022 - May 2026',
            description:
                'Led a Salesforce consulting team, provided technical ' +
                'direction, mentored consultants, developed statements ' +
                'of work, supported presales, and designed scalable ' +
                'enterprise Salesforce solutions.'
        },
        {
            id: 'searchDiscovery',
            label: 'Search Discovery | Senior Salesforce Platform Engineer',
            dates: 'May 2020 - July 2022',
            description:
                'Designed cross-object automation frameworks, ' +
                'financial integrations, and scalable Apex solutions. ' +
                'Led configuration and optimization of Certinia PSA ' +
                'and Accounting.'
        },
        {
            id: 'simplus',
            label: 'Simplus | Salesforce DevOps Director',
            dates: 'August 2019 - May 2020',
            description:
                'Owned DevOps strategy for a 500+ user Salesforce ' +
                'organization. Implemented branching strategies, ' +
                'deployment validation, release governance, and ' +
                'managed an offshore development team.'
        },
        {
            id: 'dealmoon',
            label: 'Dealmoon | Salesforce / Certinia Administrator',
            dates: 'March 2019 - August 2019',
            description:
                'Designed financial automation processes, developed ' +
                'custom interfaces, integrated DocuSign, and supported ' +
                'over 150 Lightning users.'
        },
        {
            id: 'newWestern',
            label: 'New Western Acquisitions | Salesforce Administrator / Jr. Developer',
            dates: 'March 2018 - April 2019',
            description:
                'Supported a new Salesforce implementation, redesigned ' +
                'the data model, developed Apex triggers and Visualforce ' +
                'components, and implemented DocuSign and Five9 integrations.'
        },
        {
            id: 'eci',
            label: 'ECi Software Solutions | Senior Salesforce Administrator',
            dates: 'September 2015 - March 2018',
            description:
                'Designed Salesforce integrations, led the ' +
                'reimplementation of Certinia PSA, strengthened ' +
                'security architecture, and managed Salesforce CPQ.'
        },
        {
            id: 'goosehead',
            label: 'Goosehead Insurance | Agency Support Manager',
            dates: 'March 2011 - September 2015',
            description:
                'Designed franchise-level security architecture, ' +
                'implemented scalable record visibility, standardized ' +
                'reporting, and delivered Salesforce training to ' +
                'over 750 users.'
        }
    ];

    leadership = [
        'Enterprise DevOps strategy and release governance',
        'Code reviews and architecture audits',
        'Development standards and naming conventions',
        'Cross-team technical design sessions',
        'Solution estimation and statements of work',
        'Developer mentorship and technical training',
        'Cross-training non-Salesforce developers'
    ];

    certifications = [
        'Salesforce Certified Administrator',
        'Salesforce Certified Advanced Administrator',
        'Salesforce Certified Platform App Builder',
        'Salesforce Certified Platform Developer I',
        'Salesforce Certified Sales Cloud Consultant',
        'Trailhead Ranger'
    ];
}