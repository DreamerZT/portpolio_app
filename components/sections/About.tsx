'use client';

import { motion } from 'framer-motion';
import { Section, SectionTitle } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { SkillBar } from '@/components/ui/SkillBar';
import { skills, experiences } from '@/data/portfolio';
import { FiBriefcase, FiAward } from 'react-icons/fi';

export function About() {
  return (
    <Section id="about" className="bg-gray-50 dark:bg-gray-900">
      <SectionTitle subtitle="저에 대해 소개합니다">
        About Me
      </SectionTitle>

      {/* Skills Section */}
      <div className="mb-20">
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          기술 스택
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Card>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  {category.category}
                </h4>
                <div>
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      skill={skill}
                      index={skillIndex}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Experience Timeline */}
      <div>
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
          경력
        </h3>
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="relative pl-8 pb-12 last:pb-0"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              {/* Timeline Line */}
              {index !== experiences.length - 1 && (
                <div className="absolute left-[15px] top-8 bottom-0 w-0.5 bg-blue-600" />
              )}

              {/* Timeline Dot */}
              <div className="absolute left-0 top-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <FiBriefcase className="w-4 h-4 text-white" />
              </div>

              <Card hover>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {exp.position}
                    </h4>
                    <p className="text-lg text-blue-600 dark:text-blue-400 font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400 mt-2 md:mt-0">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.description.map((desc, i) => (
                    <li
                      key={i}
                      className="text-gray-700 dark:text-gray-300 flex items-start"
                    >
                      <span className="text-blue-600 mr-2">•</span>
                      {desc}
                    </li>
                  ))}
                </ul>

                {exp.achievements && exp.achievements.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-2 mb-2">
                      <FiAward className="text-blue-600" />
                      <span className="font-semibold text-gray-900 dark:text-white">
                        주요 성과
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-gray-700 dark:text-gray-300 flex items-start"
                        >
                          <span className="text-green-600 mr-2">✓</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

