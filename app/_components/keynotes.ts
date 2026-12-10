export type Keynote = {
  id: string
  icon: string
  title: string
  body: string
  bestFor?: string
  /** Text Chris still has to supply or confirm. Shown as a marked blank. */
  tbd?: string
  href?: string
  linkLabel?: string
}

export const KEYNOTES: Record<string, Keynote> = {
  pressure: {
    id: 'pressure',
    icon: '⚡',
    title: 'Pressure Is a Privilege',
    body: 'Performance shows up under pressure. This talk explains, in plain language drawn from psychology, what pressure does to judgment, and teaches four habits people can use the same week: pause before you respond, name what the room is carrying, shrink it to the next step, and reset between heavy moments.',
    bestFor: 'Corporate leadership teams, sales organizations, HR professionals and high-performance teams.',
  },
  pivot: {
    id: 'pivot',
    icon: '↻',
    title: 'The Psychology of the Pivot',
    body: '',
    tbd: 'Chris to add: a two to three sentence description of this keynote and who it is best for.',
  },
  pinkLemon: {
    id: 'pinkLemon',
    icon: '🍋',
    title: 'The Pink Lemon',
    body: 'Built on Chris’s new book. Getting beaten, losing by an inch, having something taken, chasing the wrong prize and walking away on purpose all get called a loss. Each one needs a different response, and the usual advice only fits one of them.',
    tbd: 'Chris to confirm: the audiences this keynote is best for.',
    href: '/pinklemon',
    linkLabel: 'See the Book',
  },
  invisible: {
    id: 'invisible',
    icon: '👁',
    title: 'The Invisible Injury',
    body: 'Some of what wears down performance and retention never shows up on a report. This talk names those hidden barriers and helps people move from reacting to their days to executing on purpose.',
    bestFor: 'School districts, HR teams and universities.',
  },
  whatIf: {
    id: 'whatIf',
    icon: '💡',
    title: 'The What If Effect',
    body: 'Built on Chris’s book, this talk helps audiences replace fear-based “what if” thinking with questions that lead to action and a plan.',
    bestFor: 'Any audience ready to execute at a higher level.',
  },
  bat: {
    id: 'bat',
    icon: '⚾',
    title: 'Take the Bat Off Your Shoulders',
    body: 'Chris was twelve, facing the best pitcher in the league, and had already decided not to swing until a coach yelled five words from the dugout. Built on his own story of setbacks, this talk leaves students with one idea: where you are right now does not have to decide where you finish.',
    bestFor: 'Middle school, high school and college students, assemblies, leadership days, athletics programs and graduations.',
  },
  nextPlay: {
    id: 'nextPlay',
    icon: '🏅',
    title: 'Next Play',
    body: 'Youth athlete leadership for girls’ and boys’ teams. Student-athletes practice staying composed under pressure, speaking up for teammates and responding to setbacks together.',
    bestFor: 'School and club teams, athletic departments and youth sports organizations.',
    href: '/youth-athlete-leadership',
    linkLabel: 'Explore Youth Athlete Leadership',
  },
}

export const FORMATS = 'Keynotes (60 minutes, with shorter talks available), half-day workshops, full-day training and multi-session programs, in person or virtual.'
