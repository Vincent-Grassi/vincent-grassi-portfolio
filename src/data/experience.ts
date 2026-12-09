import type { Experience } from '../types/content'

/**
 * Professional experience, most recent companies first.
 * Each entry powers the homepage preview, the Experience index, and `/experience/:slug`.
 */
export const experience: readonly Experience[] = [
  {
    slug: 'abm-industries',
    company: 'ABM Industries',
    position: 'Emerging Technology Intern',
    dates: 'Summer 2026',
    location: 'New York, NY',
    summary:
      'Built AI research agents and evaluated emerging technologies across the facilities management industry, with a focus on robotics, automation, digital twins, and smart building technologies.',
    overview:
      "My internship at ABM introduced me to the intersection of technology, business strategy, and facilities management. Working with the Emerging Technology team, I researched new technologies and industry trends to identify opportunities for innovation across the company's operations.\n\nUnlike my previous internships, which focused primarily on developing technical solutions, my work at ABM centered on evaluating technologies and understanding their potential applications within a large enterprise.",
    featuredTechnologies: [
      'AI Agents',
      'ChatGPT',
      'Robotics',
      'Digital Twins',
      'Smart Buildings',
    ],
    works: [
      {
        title: 'AI-Powered Research Agents',
        paragraphs: [
          'I developed ChatGPT-based research agents to assist the Emerging Technology team with technology and competitive research. The agents helped streamline the process of gathering, organizing, and synthesizing information while improving consistency across research tasks.',
          'I used these tools to support market analyses, technology evaluations, and research summaries. I also presented findings to the Emerging Technology team and prepared materials intended to support broader strategic planning.',
        ],
      },
      {
        title: 'Emerging Technology & Market Research',
        paragraphs: [
          'My research covered a range of technologies with potential applications in facilities management, including autonomous floor scrubbers, restroom cleaning robots, digital twin platforms, and smart building systems.',
          'I examined existing products, emerging capabilities, and developments among competitors to better understand where these technologies could provide operational value. This involved considering their practical applications, limitations, and potential integration into existing facilities management processes.',
          'The experience helped me develop a broader perspective on technology evaluation, particularly the distinction between an innovative product and a solution that addresses a meaningful business need.',
        ],
      },
      {
        title: 'Facilities Management in Practice',
        paragraphs: [
          'During my internship, I had the opportunity to visit the World Trade Center and Google\'s offices in New York City, where I observed facilities management operations firsthand.',
          'Seeing these environments provided valuable context for my research. It helped me better understand the complexity of managing large commercial facilities and how technologies such as robotics, automation, and digital twins could support day-to-day operations.',
        ],
        technologies: [
          'AI Agents',
          'ChatGPT',
          'Robotics',
          'Automation',
          'Digital Twins',
          'Smart Buildings',
          'Market Research',
          'Competitive Analysis',
        ],
        figures: [
          {
            src: '/experience/google-abm.webp',
            alt: "Group photograph on a stair landing at Google's New York offices during an ABM internship site visit.",
            caption: "Visiting Google's New York offices during my internship at ABM.",
            width: 1400,
            height: 1050,
          },
        ],
      },
    ],
  },
  {
    slug: 'arizona-beverage-company',
    company: 'AriZona Beverage Company',
    position: 'Data Analyst / Developer Intern',
    dates: 'Summer 2024 & Summer 2025',
    summary:
      'Over two summers at AriZona, I developed solutions spanning data engineering, business intelligence, and applied AI, from modernizing company-wide sales reporting to exploring intelligent document processing and retail computer vision.',
    overview:
      "My two summers at AriZona gave me the opportunity to work on both established enterprise systems and emerging technologies. During my first internship, I focused on improving the infrastructure behind the company's sales reporting. When I returned the following summer, my work shifted toward exploring how artificial intelligence could improve existing business processes.",
    featuredTechnologies: [
      'Google BigQuery',
      'Tableau',
      'Claude Sonnet',
      'Vertex AI',
      'Roboflow',
    ],
    seasons: [
      {
        label: 'Summer 2024',
        works: [
          {
            title: 'Modernizing Sales Reporting',
            paragraphs: [
              "My first internship focused on improving the accuracy and efficiency of AriZona's sales reporting infrastructure. I reviewed the company's existing reporting process, reconciled data between Tableau and SAP Business Intelligence, investigated discrepancies, and redesigned reports to make sales information more accessible and easier to interpret.",
              'As part of this work, I developed a new data view in Google BigQuery, converting existing Transact-SQL queries to GoogleSQL and optimizing their performance. The view went on to power 90% of the company\'s sales reports, improving processing speeds and providing a more reliable foundation for reporting.',
              'I documented the underlying queries and reporting workflow and presented the improvements to company leadership, helping ensure that the solution could be maintained and expanded beyond my internship.',
            ],
            highlight: {
              value: '90%',
              label:
                'of company-wide sales reports powered by the new BigQuery data view.',
            },
            technologies: [
              'Google BigQuery',
              'GoogleSQL',
              'T-SQL',
              'Tableau',
              'SAP Business Intelligence',
            ],
          },
        ],
      },
      {
        label: 'Summer 2025',
        works: [
          {
            title: 'Intelligent Invoice Processing',
            paragraphs: [
              "During my second summer, I explored how large language models could improve AriZona's existing invoice processing system. Traditional optical character recognition struggled with variations in invoice formats, making intelligent document extraction an interesting area for experimentation.",
              "I evaluated models from Anthropic, OpenAI, and Google, explored the capabilities of Vertex AI Model Garden, and experimented with fine-tuning models using historical invoice data. After comparing different approaches, I found that Anthropic's Claude Sonnet produced the most promising results.",
              'I developed an experimental invoice parsing system using Google Cloud Run and worked with Power BI as part of a broader workflow involving email, BigQuery, and SAP. The prototype demonstrated improved invoice extraction performance compared to the existing OCR approach.',
              'The project gave me firsthand experience evaluating AI technologies beyond their standalone capabilities, particularly when considering how they could fit into established enterprise systems.',
            ],
            technologies: [
              'Claude Sonnet',
              'OpenAI',
              'Gemini',
              'Vertex AI',
              'Google Cloud Run',
              'Power BI',
              'BigQuery',
              'SAP',
              'LLM Fine-Tuning',
            ],
          },
          {
            title: 'Retail Inventory & Computer Vision',
            paragraphs: [
              "Alongside another intern, I worked on developing a computer vision system to help AriZona's sales representatives track beverage inventory in retail stores.",
              'We visited convenience stores, including 7-Eleven, to collect photographs of beverage displays. We then annotated individual products and used Roboflow to develop object detection models capable of recognizing both AriZona products and competing beverage brands.',
              'Beyond simplifying inventory counts, the project explored how information collected from retail shelves could be combined with sales data to identify trends in product availability, competitor presence, and product performance.',
              'This project allowed me to work through the practical stages of developing a computer vision solution, from collecting and preparing real-world training data to developing models around a specific business application.',
            ],
            technologies: [
              'Roboflow',
              'Computer Vision',
              'Object Detection',
              'Data Annotation',
            ],
            figures: [
              {
                src: '/experience/arizona-fridge.webp',
                alt: 'Glass-door retail cooler stocked with AriZona teas and juices alongside competing beverage brands in a convenience store.',
                caption: 'AriZona beverage display in a retail setting.',
                width: 1400,
                height: 1867,
              },
            ],
          },
        ],
      },
    ],
    closingFigures: [
      {
        src: '/experience/arizona-ceo.webp',
        alt: 'Photograph from time at AriZona Beverage Company, taken in front of a beverage label design on a screen.',
        caption: 'A memorable moment from my time at AriZona.',
        width: 900,
        height: 1108,
      },
    ],
  },
]

/** Roles shown on the homepage Experience band. */
export const featuredExperience = experience
