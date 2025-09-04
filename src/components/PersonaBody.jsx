import { useState } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight, Sparkles } from "lucide-react";

const PersonaBody = () => {
  const [selectedPersona, setSelectedPersona] = useState(null);

  function handleChat(name) {
    console.log(`Start learning with ${name}`);
  }

  const personas = [
    {
      id: 1,
      name: "Hitesh Choudhary",
      title: "Full-Stack Development Mentor",
      description:
        "Expert in JavaScript, React, Node.js, and modern web technologies. Get guidance on coding best practices, project architecture, and career advice from a seasoned developer and educator.",
      tags: ["JavaScript", "React", "Web Development", "Mentorship"],
      avatar: "https://news.hybriques.com/hnn_files/2024/02/image-1132.png", // ✅ Hitesh image
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50",
    },
    {
      id: 2,
      name: "Piyush Garg",
      title: "Backend & DevOps Specialist",
      description:
        "Master of backend systems, cloud architecture, and DevOps practices. Learn about scalable applications, system design, and deployment strategies from an industry expert.",
      tags: ["Backend", "DevOps", "System Design", "Cloud"],
      avatar:
        "https://cdn.bio.link/uploads/profile_pictures/2022-09-03/c1r1NIB9gP7tAMe6Ih9L6OKhAUArWDXE.png", // ✅ Piyush image
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Main Content */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
              Welcome to{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI Persona
              </span>
            </h1>
            <div className="flex justify-center mb-8">
              <Sparkles className="text-purple-500 animate-pulse" size={32} />
            </div>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
              Experience conversations with AI personalities crafted to inspire,
              educate, and engage. Each persona brings unique expertise,
              communication styles, and perspectives to help you learn, create,
              and grow. Choose your ideal AI companion and start meaningful
              conversations today.
            </p>
          </div>

          {/* Personas Cards Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-300">
              Choose Your Persona
            </h2>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {personas.map((persona, index) => (
                <div
                  key={persona.id}
                  className={`group relative bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 hover:shadow-2xl hover:scale-105 transition-all duration-500 cursor-pointer animate-in fade-in-0 slide-in-from-bottom-4 duration-700 ${
                    index === 0 ? "delay-400" : "delay-500"
                  }`}
                  onMouseEnter={() => setSelectedPersona(persona.id)}
                  onMouseLeave={() => setSelectedPersona(null)}
                >
                  {/* Background Gradient Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${persona.bgGradient} opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-3xl`}
                  ></div>

                  {/* Card Content */}
                  <div className="relative z-10">
                    {/* Avatar and Name */}
                    <div className="flex items-center mb-6">
                      <div
                        className={`w-16 h-16 bg-gradient-to-br ${persona.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mr-4 overflow-hidden`}
                      >
                        <img
                          src={persona.avatar}
                          alt={persona.name}
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                          {persona.name}
                        </h3>
                        <p
                          className={`text-transparent bg-gradient-to-r ${persona.gradient} bg-clip-text font-semibold text-lg`}
                        >
                          {persona.title}
                        </p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-base leading-relaxed mb-6">
                      {persona.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {persona.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className={`px-3 py-1 text-sm font-medium text-white bg-gradient-to-r ${persona.gradient} rounded-full shadow-sm`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Chat Button */}
                    <Link to={`/chat/${persona.id}`}>
                      <button
                        onClick={() => handleChat(persona.name)}
                        className={`w-full py-3 px-6 bg-gradient-to-r ${persona.gradient} text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2 group/btn`}
                      >
                        <MessageCircle size={20} />
                        <span>Start Chatting</span>
                        <ArrowRight
                          size={18}
                          className="group-hover/btn:translate-x-1 transition-transform duration-200"
                        />
                      </button>
                    </Link>
                  </div>

                  {/* Floating Elements */}
                  {selectedPersona === persona.id && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-600">
            <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/30 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to Start Your AI Journey?
              </h3>
              <p className="text-gray-600 mb-6">
                Select a persona above and begin engaging conversations that
                will transform how you learn and create.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Get Started Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonaBody;
