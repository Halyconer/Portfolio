export interface Project {
    n: string
    title: string
    kind: string
    year: string
    tagline: string
    blurb: string
    stack: string[]
    url?: string
}

export const projects: Project[] = [
    {
        n: '01',
        title: 'Thesis',
        kind: 'Research',
        year: '2026',
        tagline: 'Anomalies in long-short calendar trades.',
        blurb: 'Market-anomalies research on the Monday effect in emerging economies using time-series analysis with an array of pricing models in Python.',
        stack: ['Python'],
    },
    {
        n: '02',
        title: 'Ecommerce',
        kind: 'Interview Build',
        year: '2026',
        tagline: 'Full-stack storefront, built for an interview brief.',
        blurb: 'Full-stack storefront built with React, Vite, and Supabase with an intentionally broken SDK.',
        stack: ['React', 'Vite', 'Supabase'],
        url: '/e-commerce',
    },
    {
        n: '03',
        title: 'Training Load Dashboard',
        kind: 'Health Data',
        year: '2026',
        tagline: 'One load number across every sport.',
        blurb: 'Self-hosted dashboard that merges Hevy lifting logs with manually logged sports, scores session load, per-muscle strain and injury risk, and gets a weekly coaching note from Claude.',
        stack: ['Python', 'Flask', 'PostgreSQL'],
        url: 'https://training.adrianeddy.com/demo?from=projects',
    },
    {
        n: '04',
        title: 'Algorithmic Trading System',
        kind: 'Trading',
        year: '2026',
        tagline: 'Risk-parity weights, live broker.',
        blurb: 'Autonomous trader that computes risk-parity weights and executes trades in real time to rebalance a live portfolio.',
        stack: ['Python', 'IBKR', 'Pandas'],
    },
    // {
    //     n: '03',
    //     title: 'Financial Derivatives Pricing Engine',
    //     kind: 'Quant',
    //     year: '2025',
    //     tagline: 'Black–Scholes, Monte Carlo, CAPM.',
    //     blurb: 'Suite of pricing tools: Black–Scholes options, Monte Carlo simulation, CAPM, and stochastic models.',
    //     stack: ['Python', 'NumPy', 'SciPy'],
    //     url: 'https://github.com/thompgt/black-scholes',
    // },
    {
        n: '05',
        title: 'NYU BioKind — Tech Lead',
        kind: 'Leadership',
        year: '2024-26',
        tagline: 'Saved nonprofits $10k+ in outsourcing.',
        blurb: 'Full-stack BI for nonprofits. Database, pipelines, AutoML. Saved partners up to $10k in outsourcing.',
        stack: ['SQL', 'Python', 'AutoML'],
        url: 'https://github.com/Halyconer/biokind-projectteam1',
    },
]
