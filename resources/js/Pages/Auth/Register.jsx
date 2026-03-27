import { Head, Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), { onFinish: () => reset('password', 'password_confirmation') });
    };

    return (
        <div className="min-h-screen flex bg-gray-50">
            <Head title="Create Account" />

            {/* Left panel — white bg with purple branding card */}
            <div className="hidden lg:flex lg:w-1/2 bg-white flex-col items-center justify-center p-12 border-r border-gray-200">
                <div className="w-full max-w-sm">
                    {/* Logo */}
                    <div className="flex items-center gap-2 mb-10">
                        <i className="fas fa-envelope-open-text text-2xl text-indigo-600"></i>
                        <span className="text-xl font-bold text-gray-900">Aomail</span>
                    </div>

                    {/* Purple branding card */}
                    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 text-white mb-8">
                        <h1 className="text-2xl font-bold mb-3 leading-tight">
                            Start managing email<br />the smarter way
                        </h1>
                        <p className="text-indigo-200 text-sm mb-6">
                            Join professionals using Aomail to save time and stay on top of their inbox.
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            {[
                                { icon: 'fa-bolt', label: 'Fast setup', sub: 'Ready in minutes' },
                                { icon: 'fa-shield-halved', label: 'Secure', sub: 'Encrypted' },
                                { icon: 'fa-robot', label: 'AI-powered', sub: 'Smart suggestions' },
                                { icon: 'fa-chart-line', label: 'Analytics', sub: 'Track your inbox' },
                            ].map(({ icon, label, sub }) => (
                                <div key={label} className="bg-white/10 rounded-xl p-3">
                                    <i className={`fas ${icon} text-white mb-1 block text-sm`}></i>
                                    <p className="text-white text-xs font-medium">{label}</p>
                                    <p className="text-indigo-200 text-xs">{sub}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <p className="text-gray-400 text-xs">© 2025 Aomail. All rights reserved.</p>
                </div>
            </div>

            {/* Right panel — form */}
            <div className="flex-1 flex items-center justify-center p-8 bg-gray-50">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="flex items-center gap-2 mb-8 lg:hidden">
                        <i className="fas fa-envelope-open-text text-2xl text-indigo-600"></i>
                        <span className="text-xl font-bold text-gray-900">Aomail</span>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Create your account</h2>
                    <p className="text-gray-500 text-sm mb-8">Get started for free — no credit card required</p>

                    <form onSubmit={submit} className="space-y-5">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Full name
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={data.name}
                                onChange={e => setData('name', e.target.value)}
                                autoComplete="name"
                                autoFocus
                                placeholder="John Doe"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            />
                            {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                                Email address
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                autoComplete="username"
                                placeholder="you@example.com"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            />
                            {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                autoComplete="new-password"
                                placeholder="Min. 8 characters"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            />
                            {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
                        </div>

                        <div>
                            <label htmlFor="password_confirmation" className="block text-sm font-medium text-gray-700 mb-1">
                                Confirm password
                            </label>
                            <input
                                id="password_confirmation"
                                type="password"
                                value={data.password_confirmation}
                                onChange={e => setData('password_confirmation', e.target.value)}
                                autoComplete="new-password"
                                placeholder="••••••••"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            />
                            {errors.password_confirmation && <p className="mt-1.5 text-xs text-red-600">{errors.password_confirmation}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2.5 px-4 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                        >
                            {processing ? 'Creating account...' : 'Create account'}
                        </button>

                        <p className="text-center text-xs text-gray-400">
                            By creating an account you agree to our{' '}
                            <a href="#" className="text-indigo-600 hover:underline">Terms of Service</a>
                            {' '}and{' '}
                            <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>
                        </p>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Already have an account?{' '}
                        <Link href={route('login')} className="text-indigo-600 font-medium hover:text-indigo-700">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
