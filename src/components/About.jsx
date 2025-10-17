import Founder from "../assets/Founder.jpg";

const About = () => {
  return (
    <section className="bg-gray-900 text-white py-25 px-6 mt-12">
      <div className="max-w-6xl mx-auto text-center">
        {/* Section Heading */}
        <h2 className="text-4xl font-bold text-gradient">About Nothing Site</h2>
        <p className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto">
          Nothing Site is a platform where people can vent their frustrations, express emotions, and share thoughts anonymously.  
          A judgment-free zone for anyone seeking relief and support.
        </p>

        {/* Purpose & Goals */}
        <div className="mt-10 text-left max-w-4xl mx-auto bg-gray-800 p-6 rounded-lg shadow-lg">
          <h3 className="text-2xl font-semibold text-center text-gradient">🎯 Our Purpose</h3>
          <ul className="mt-4 space-y-3 text-gray-300">
            <li>✔ Provide a **safe and anonymous** platform for emotional expression.</li>
            <li>✔ Help people **release stress and negativity** without fear of judgment.</li>
            <li>✔ Encourage **healthy emotional well-being** through community support.</li>
            <li>✔ Create a **non-toxic and supportive** online space for everyone.</li>
          </ul>

          <h3 className="text-2xl font-semibold text-center text-gradient mt-8">🚀 Our Goals</h3>
          <ul className="mt-4 space-y-3 text-gray-300">
            <li>✔ Build a **global community** of users who uplift and support each other.</li>
            <li>✔ Continuously **enhance user experience** for seamless anonymous sharing.</li>
            <li>✔ Partner with **mental health experts** to provide guidance and resources.</li>
            <li>✔ Expand into **multiple languages & regions** for broader accessibility.</li>
          </ul>
        </div>

        {/* Founder Section */}
        <div className="mt-16 flex flex-col items-center">
          <img
            src={Founder}
            alt="Founder Vikram Nayak"
            className="w-32 h-32 rounded-full shadow-lg"
          />
          <h3 className="text-2xl font-semibold mt-4">Vikram Nayak</h3>
          <p className="text-gray-400">Founder & Creator of Nothing Site</p>
          <p className="mt-2 max-w-2xl text-gray-300 italic">
            "I built Nothing Site as a space where people can truly be themselves, express emotions freely,  
            and find a community that listens without judgment."
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
