export interface ApproachStep {
  id: string;
  title: string;
  description: string;
  /** What the client holds at the end of the step. */
  output: string;
}

/** The working method: understand, design, build, support. */
export const approachSteps: ApproachStep[] = [
  {
    id: 'understand',
    title: 'Understand',
    description: 'We learn how the work runs today, who does what, and where it slows down.',
    output: 'A written scope and price',
  },
  {
    id: 'design',
    title: 'Design',
    description: 'We plan the screens and the data around your requirements, and you question them early.',
    output: 'Screens agreed before code',
  },
  {
    id: 'build',
    title: 'Build',
    description: 'We develop in stages you can see and test, starting with the part that matters most.',
    output: 'Working software, stage by stage',
  },
  {
    id: 'support',
    title: 'Support',
    description: 'We stay after launch to fix, update and improve what we built.',
    output: 'A support plan in writing',
  },
];
