import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), { onFinish: () => reset('password') });
    };

    return (
        <div className="min-h-screen flex bg-gray-50">
            <Head title="Sign In" />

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
                            Your AI-powered<br />email workspace
                        </h1>
                        <p className="text-indigo-200 text-sm mb-6">
                            Draft smarter, reply faster, and manage your inbox with the help of AI.
                        </p>
                        <div className="space-y-3">
                            {[
                                { icon: 'fa-magic-wand-sparkles', text: 'AI-assisted email drafting' },
                                { icon: 'fa-chart-bar', text: 'Inbox analytics & insights' },
                                { icon: 'fa-users', text: 'Team collaboration tools' },
                            ].map(({ icon, text }) => (
                                <div key={text} className="flex items-center gap-3 text-indigo-100">
                                    <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <i className={`fas ${icon} text-xs`}></i>
                                    </div>
                                    <span className="text-sm">{text}</span>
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

                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h2>
                    <p className="text-gray-500 text-sm mb-8">Sign in to your account to continue</p>

                    {status && (
                        <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700">
                            {status}
                        </div>
                    )}

                    <form onSubmit={submit} className="space-y-5">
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
                                autoFocus
                                placeholder="you@example.com"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            />
                            {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1">
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                                    Password
                                </label>
                                {canResetPassword && (
                                    <Link href={route('password.request')} className="text-xs text-indigo-600 hover:text-indigo-700">
                                        Forgot password?
                                    </Link>
                                )}
                            </div>
                            <input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                autoComplete="current-password"
                                placeholder="••••••••"
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                            />
                            {errors.password && <p className="mt-1.5 text-xs text-red-600">{errors.password}</p>}
                        </div>

                        <div className="flex items-center gap-2">
                            <input
                                id="remember"
                                type="checkbox"
                                checked={data.remember}
                                onChange={e => setData('remember', e.target.checked)}
                                className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                            />
                            <label htmlFor="remember" className="text-sm text-gray-600">Remember me</label>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2.5 px-4 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                        >
                            {processing ? 'Signing in...' : 'Sign in'}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm text-gray-500">
                        Don't have an account?{' '}
                        <Link href={route('register')} className="text-indigo-600 font-medium hover:text-indigo-700">
                            Create one free
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
