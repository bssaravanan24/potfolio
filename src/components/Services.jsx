import { motion } from 'framer-motion'
import { 
  SiReact, 
  SiAndroid,
  SiNodedotjs,
  SiEthereum,
  SiOpenai,
  SiGraphql
} from 'react-icons/si'
import { FaMobileAlt, FaCode, FaServer, FaBrain, FaRobot, FaDatabase } from 'react-icons/fa'
import './Services.css'

const Services = () => {
  const services = [
    {
      icon: <SiReact />,
      title: 'React Development',
      description: 'Building dynamic and interactive web applications using React.js, reusable components, React Hooks, and modern frontend development practices.'
    },
    {
      icon: <FaMobileAlt />,
      title: 'Responsive Web Design',
      description: 'Creating mobile-friendly and responsive websites using HTML5, CSS3, Bootstrap, and Tailwind CSS to ensure seamless experiences across all devices.'
    },
    {
      icon: <SiNodedotjs />,
      title: 'UI Development',
      description: 'Transforming design concepts into visually appealing and user-friendly interfaces with clean layouts, modern styling, and consistent design principles.'
    },
    {
      icon: <SiEthereum />,
      title: 'JavaScript Development',
      description: 'Developing interactive web experiences using JavaScript, DOM manipulation, event handling, and modern ES6+ features.'
    },
    {
      icon: <SiOpenai />,
      title: 'API Integration',
      description: 'Integrating REST APIs into frontend applications to fetch, manage, and display dynamic data while ensuring smooth communication with backend services.'
    },
    {
      icon: <SiGraphql />,
      title: 'Firebase & Deployment',
      description: 'Working with Firebase for backend services and authentication, with basic knowledge of AWS and CI/CD workflows for application deployment.'
    }
  ]

  return (
    <section id="services" className="services">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What I Build
        </motion.h2>
        
        <motion.p 
          className="services-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Specialized in creating modern, responsive, and user-friendly web interfaces using <strong>HTML</strong>, <strong>CSS</strong>, <strong>JavaScript</strong>, and <strong>React.js</strong>, focusing on clean UI design, reusable components, and seamless user experiences. </motion.p>
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card-professional"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="service-icon-professional">
                {service.icon}
              </div>
              <h3 className="service-title-professional">{service.title}</h3>
              <p className="service-description-professional">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
