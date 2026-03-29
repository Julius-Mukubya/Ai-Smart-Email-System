import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

const plans = [
    {
        id: 'free',
        name: 'Free',
        price: 0,
        period: 'forever',
        description: 'Perfect for personal use and trying out Aomail.',
        color: 'gray',
        features: [
            '1 email account',
            '500 emails / month',
            'AI assistant (10 queries/day)',
            '1 GB storage',
            'Basic analytics',
        ],
        cta: 'Get started free',
    },
    {
        id: 'pro',
        name: 'Pro',
        price: 12,
        period: 'per month',
        description: 'For power users who need more AI and storage.',
        color: 'indigo',
        popular: true,
        features: [
            '3 email accounts',
            'Unlimited emails',
            'Full AI access (unlimited)',
            '10 GB storage',
            'Advanced analytics',
            'Priority support',
        ],
        cta: 'Start Pro',
    },
    {
        id: 'business',
        name: 'Business',
        price: 39,
        period: 'per month',
        description: 'For teams that need collaboration and bulk tools.',
        color: 'purple',
        features: [
            'Up to 10 users',
            'Unlimited email accounts',
            'Bulk messaging campaigns',
            'Team analytics dashboard',
            '25 GB storage',
            'Priority support',
            'Custom email rules',
        ],
        cta: 'Start Business',
    },
    {
        id: 'enterprise',
        name: 'Enterprise',
        price: null,
        period: 'custom pricing',
        description: 'For large organisations with custom needs.',
        color: 'gray',
        features: [
            'Unlimited users',
            'Custom domain',
            'SSO / SAML',
            'Dedicated account manager',
            'SLA guarantee',
            'Custom integrations',
            'Unlimited storage',
        ],
        cta: 'Contact us',
    },
];

const colorMap = {
    gray:   { badge: 'bg-gray-100 text-gray-700', btn: 'bg-gray-800 hover:bg-gray-900 text-white', check: 'text-gray-500', border: 'border-gray-200' },
    indigo: { badge: 'bg-indigo-100 text-indigo-700', btn: 'bg-indigo-600 hover:bg-indigo-700 text-white', check: 'text-indigo-500', border: 'border-indigo-400' },
    purple: { badge: 'bg-purple-100 text-purple-700', btn: 'bg-purple-600 hover:bg-purple-700 text-white', check: 'text-purple-500', border: 'border-purple-300' },
};

export default function Pricing({ currentPlan }) {
    const [selecting, setSelecting] = useState(null);

    const selectPlan = (planId) => {
        if (planId === 'enterprise') {
            window.location.href = 'mailto:sales@aomail.com?subject=Enterprise Plan Inquiry';
            return;
        }
        setSelecting(planId);
        router.post(route('pricing.select'), { plan: planId }, {
            onFinish: () => setSelecting(null),
        });
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Head title="Choose a Plan" />

            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <i className="fas fa-envelope-open-text text-2xl text-indigo-600"></i>
                    <span className="text-xl font-bold text-gray-900">Aomail</span>
                </div>
                {currentPlan && currentPlan !== 'free' && (
                    <a href={route('dashboard')} className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                        Go to dashboard →
                    </a>
                )}
            </div>

            <div className="max-w-6xl mx-auto px-6 py-16">
                {/* Title */}
                <div className="text-center mb-14">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose your plan</h1>
                    <p className="text-lg text-gray-500 max-w-xl mx-auto">
                        Start free and upgrade as you grow. All plans include Gmail integration and AI assistance.
                    </p>
                </div>

                {/* Plans grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {plans.map((plan) => {
                        const c = colorMap[plan.color];
                        const isCurrent = currentPlan === plan.id;
                        return (
                            <div
                                key={plan.id}
                                className={`relative bg-white rounded-2xl border-2 p-6 flex flex-col transition-shadow hover:shadow-md ${
                                    plan.popular ? `${c.border} shadow-md` : 'border-gray-200'
                                }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                        <span className="bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                                            Most popular
                                        </span>
                                    </div>
                                )}

                                <div className="mb-6">
                                    <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${c.badge}`}>
                                        {plan.name}
                                    </span>
                                    <div className="flex items-end gap-1 mb-2">
                                        {plan.price === null ? (
                                            <span className="text-3xl font-bold text-gray-900">Custom</span>
                                        ) : plan.price === 0 ? (
                                            <span className="text-3xl font-bold text-gray-900">Free</span>
                                        ) : (
                                            <>
                                                <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                                                <span className="text-gray-400 text-sm mb-1">/{plan.period}</span>
                                            </>
                                        )}
                                    </div>
                                    <p className="text-sm text-gray-500">{plan.description}</p>
                                </div>

                                <ul className="space-y-2.5 mb-8 flex-1">
                                    {plan.features.map((f) => (
                                        <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                                            <i className={`fas fa-check mt-0.5 flex-shrink-0 ${c.check}`}></i>
                                            {f}
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => selectPlan(plan.id)}
                                    disabled={isCurrent || selecting === plan.id}
                                    className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${c.btn} disabled:opacity-60 disabled:cursor-not-allowed`}
                                >
                                    {selecting === plan.id ? (
                                        <span><i className="fas fa-spinner fa-spin mr-2"></i>Processing...</span>
                                    ) : isCurrent ? (
                                        <span><i className="fas fa-check mr-2"></i>Current plan</span>
                                    ) : (
                                        plan.cta
                                    )}
                                </button>
                            </div>
                        );
                    })}
                </div>

                <p className="text-center text-sm text-gray-400 mt-10">
                    All paid plans come with a 14-day free trial. No credit card required to start.
                </p>
            </div>
        </div>
    );
}
