export const questionTypes = [
  { value: 'multiple_choice', label: 'Multiple Choice' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'short_text', label: 'Short Text' },
  { value: 'long_text', label: 'Long Text' },
  { value: 'rating', label: 'Rating Scale' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'yes_no', label: 'Yes/No' },
]

export const optionBasedTypes = ['multiple_choice', 'checkbox', 'dropdown']
export const textTypes = ['short_text', 'long_text']

export const blankQuestion = (type = 'multiple_choice') => ({
  questionId: crypto.randomUUID(),
  type,
  title: 'Untitled question',
  required: false,
  placeholder: textTypes.includes(type) ? 'Type your answer here' : '',
  options: optionBasedTypes.includes(type) ? ['Option 1', 'Option 2'] : [],
  characterLimit: type === 'short_text' ? 80 : type === 'long_text' ? 300 : '',
  logic: [],
})

export const starterSurvey = {
  title: 'Dynamic Audience Discovery Survey',
  description: 'A beginner-friendly POC showing conditional Student and Business Owner survey paths.',
  status: 'draft',
  settings: {
    mode: 'multi_page',
    collectEmail: false,
    showProgress: true,
  },
  pages: [
    {
      pageId: 'page-profile',
      title: 'Profile',
      questions: [
        {
          questionId: 'q-role',
          type: 'multiple_choice',
          title: 'What best describes you?',
          required: true,
          placeholder: '',
          options: ['Student', 'Business Owner', 'Working Professional'],
          characterLimit: '',
          logic: [
            { when: 'Student', action: 'show_page', targetPageId: 'page-student' },
            { when: 'Business Owner', action: 'show_page', targetPageId: 'page-business' },
          ],
        },
      ],
    },
    // {
    //   pageId: 'page-student',
    //   title: 'Student Questions',
    //   questions: [
    //     {
    //       questionId: 'q-student-course',
    //       type: 'short_text',
    //       title: 'What course or subject are you studying?',
    //       required: true,
    //       placeholder: 'Example: Computer Science',
    //       options: [],
    //       characterLimit: 80,
    //       logic: [{ dependsOn: 'q-role', equals: 'Student' }],
    //     },
    //     {
    //       questionId: 'q-student-level',
    //       type: 'dropdown',
    //       title: 'What is your current education level?',
    //       required: false,
    //       placeholder: 'Select education level',
    //       options: ['School', 'Undergraduate', 'Postgraduate', 'Professional course'],
    //       characterLimit: '',
    //       logic: [{ dependsOn: 'q-role', equals: 'Student' }],
    //     },
    //   ],
    // },
    // {
    //   pageId: 'page-business',
    //   title: 'Business Owner Questions',
    //   questions: [
    //     {
    //       questionId: 'q-business-size',
    //       type: 'multiple_choice',
    //       title: 'How large is your business?',
    //       required: true,
    //       placeholder: '',
    //       options: ['Solo', '2-10 employees', '11-50 employees', '51+ employees'],
    //       characterLimit: '',
    //       logic: [{ dependsOn: 'q-role', equals: 'Business Owner' }],
    //     },
    //     {
    //       questionId: 'q-business-challenge',
    //       type: 'long_text',
    //       title: 'What business challenge are you trying to solve?',
    //       required: false,
    //       placeholder: 'Describe your current business need',
    //       options: [],
    //       characterLimit: 300,
    //       logic: [{ dependsOn: 'q-role', equals: 'Business Owner' }],
    //     },
    //   ],
    // },
  ],
}
