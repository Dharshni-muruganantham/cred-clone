import { motion } from "framer-motion";

function App() {
  return (
    <div className="bg-black text-white min-h-screen overflow-hidden">

      <section className="h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-b from-black to-gray-900">

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-8xl font-bold leading-tight"
        >
          rewards for <br />
          paying credit card bills.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-400 mt-6 text-lg max-w-xl"
        >
          Join the exclusive club of premium users.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 bg-white text-black px-8 py-4 rounded-full font-semibold shadow-2xl"
        >
          Download CRED
        </motion.button>

      </section>

      <section className="py-24 px-6">

  <h2 className="text-5xl font-bold text-center mb-16">
    why people love CRED
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 hover:scale-105 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-4">
        Rewards
      </h3>

      <p className="text-gray-400">
        Earn rewards and cashback on every payment.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 hover:scale-105 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-4">
        Secure Payments
      </h3>

      <p className="text-gray-400">
        Advanced encryption and secure transactions.
      </p>
    </div>

    <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10 hover:scale-105 transition-all duration-300">
      <h3 className="text-2xl font-bold mb-4">
        Premium Experience
      </h3>

      <p className="text-gray-400">
        Exclusive members-only financial ecosystem.
      </p>
    </div>

  </div>

</section>

<section className="py-32 px-6 md:px-20">

  <div className="grid md:grid-cols-2 gap-16 items-center">

    <div>
      <h2 className="text-5xl md:text-7xl font-bold leading-tight">
        built on trust.
      </h2>
    </div>

    <div>
      <p className="text-gray-400 text-lg leading-8">
        CRED is a members-only club that rewards users
        for responsible financial behavior. Experience
        premium rewards, secure transactions, and modern
        fintech solutions.
      </p>
    </div>

  </div>

</section>

<section className="py-24 px-6">

  <h2 className="text-5xl font-bold text-center mb-16">
    trusted by millions
  </h2>

  <div className="grid md:grid-cols-3 gap-8 text-center">

    <div className="bg-white/10 p-10 rounded-3xl border border-white/10">
      <h3 className="text-5xl font-bold">
        50M+
      </h3>

      <p className="text-gray-400 mt-4">
        users
      </p>
    </div>

    <div className="bg-white/10 p-10 rounded-3xl border border-white/10">
      <h3 className="text-5xl font-bold">
        100B+
      </h3>

      <p className="text-gray-400 mt-4">
        transactions
      </p>
    </div>

    <div className="bg-white/10 p-10 rounded-3xl border border-white/10">
      <h3 className="text-5xl font-bold">
        4.8★
      </h3>

      <p className="text-gray-400 mt-4">
        app rating
      </p>
    </div>

  </div>

</section>

<footer className="border-t border-gray-800 py-10 px-6 text-center text-gray-500">

  <h2 className="text-3xl font-bold text-white mb-4">
    CRED
  </h2>

  <div className="flex justify-center gap-6 mb-4">
    <p>About</p>
    <p>Careers</p>
    <p>Privacy</p>
    <p>Terms</p>
  </div>

  <p>
    © 2026 CRED Clone by MD
  </p>

</footer>

    </div>
  );
}

export default App;