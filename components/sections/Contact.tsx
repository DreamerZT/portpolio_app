'use client';

import { motion } from 'framer-motion';
import { Section, SectionTitle } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { contactLinks, profile } from '@/data/portfolio';
import { FiMail, FiGithub, FiLinkedin, FiSend } from 'react-icons/fi';

const iconMap: Record<string, any> = {
  email: FiMail,
  github: FiGithub,
  linkedin: FiLinkedin,
};

export function Contact() {
  return (
    <Section id="contact" className="bg-gray-50 dark:bg-gray-900">
      <SectionTitle subtitle="함께 일하고 싶으시다면 연락해주세요">
        Contact
      </SectionTitle>

      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              연락처 정보
            </h3>
            
            <div className="space-y-4">
              {contactLinks.map((link, index) => {
                const Icon = iconMap[link.icon];
                return (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target={link.name !== 'Email' ? '_blank' : undefined}
                    rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <Card hover>
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                          <Icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {link.name}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {link.name === 'Email' ? profile.email : `View ${link.name}`}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              메시지 보내기
            </h3>
            
            <Card>
              <form className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    이름
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="홍길동"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    이메일
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                  >
                    메시지
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-600 focus:border-transparent resize-none"
                    placeholder="메시지를 입력하세요..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 active:scale-95 transition-all duration-200 inline-flex items-center justify-center"
                >
                  <FiSend className="mr-2" />
                  보내기
                </button>
              </form>
              
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-4 text-center">
                * 현재 폼은 데모용입니다. 실제 연동을 위해서는 EmailJS 등의 서비스를 사용하세요.
              </p>
            </Card>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              함께 멋진 프로젝트를 만들어요! 🚀
            </h3>
            <p className="text-lg mb-6 opacity-90">
              새로운 기회와 협업을 항상 환영합니다
            </p>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              지금 연락하기
            </a>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}

