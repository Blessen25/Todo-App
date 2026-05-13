import "./login.css";

const Login = () => {

    return (
        <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4">
            <div className="animated-card w-full max-w-md rounded-3xl p-[2px]">
                <div className="rounded-3xl bg-zinc-950/90 p-8 shadow-2xl backdrop-blur-xl">
                <h1 className="text-center heading-1 text-4xl font-bold text-white">
                    Welcome Back
                </h1>

                <p className="mt-3 text-md text-center text-zinc-400">
                    Login to manage your daily tasks
                </p>

                <form className="mt-8 space-y-5">
                    <div>
                    <label className="mb-2 block text-sm text-zinc-300">
                        Email
                    </label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="w-full text-sm rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                        value={"Guest@todo.com"}
                    />
                    </div>

                    <div>
                    <label className="mb-2 block text-sm text-zinc-300">
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        className="w-full text-sm rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none transition focus:border-violet-500"
                        value={"Guest@login@todo"}
                    />
                    </div>

                    <button
                    type="submit"
                    className="w-full text-sm rounded-xl bg-violet-600 py-3 font-semibold text-white transition hover:bg-violet-700"
                    >
                    Login
                    </button>
                </form>

                <p className="mt-6 text-md text-center text-sm text-zinc-400">
                    <span className="cursor-pointer text-violet-400 hover:text-violet-300">
                    Have a Great Day !!!
                    </span>
                </p>
                </div>
            </div>
        </div>
  );
}

export default Login;