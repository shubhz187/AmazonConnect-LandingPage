export const COLORS = {
  bg: '#000000',
  bgDeep: '#0a0a1a',
  bgCard: 'rgba(255, 255, 255, 0.03)',
  bgCardHover: 'rgba(255, 255, 255, 0.06)',
  orange: '#FF8C00',
  orangeLight: '#FFA500',
  orangeDim: 'rgba(255, 140, 0, 0.15)',
  orangeGlow: 'rgba(255, 140, 0, 0.4)',
  amber: '#FFBF00',
  green: '#00E676',
  greenDim: 'rgba(0, 230, 118, 0.15)',
  red: '#FF3D00',
  redDim: 'rgba(255, 61, 0, 0.15)',
  blue: '#448AFF',
  blueDim: 'rgba(68, 138, 255, 0.15)',
  purple: '#B388FF',
  white: '#FFFFFF',
  textPrimary: '#E0E0E0',
  textSecondary: '#9E9E9E',
  textDim: '#616161',
  border: 'rgba(255, 255, 255, 0.08)',
  borderOrange: 'rgba(255, 140, 0, 0.3)',
  circuit: 'rgba(255, 140, 0, 0.06)',
  circuitLine: 'rgba(255, 140, 0, 0.12)',
} as const;

export const TOTAL_FRAMES = 6300;
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const SCENES = {
  scene01: { start: 0, duration: 600 },
  scene02: { start: 600, duration: 600 },
  scene03: { start: 1200, duration: 450 },
  scene04: { start: 1650, duration: 1050 },
  scene05: { start: 2700, duration: 300 },
  scene06: { start: 3000, duration: 1050 },
  scene07: { start: 4050, duration: 900 },
  scene08: { start: 4950, duration: 750 },
  scene09: { start: 5700, duration: 600 },
} as const;

export const PIPELINE_STAGES = [
  { id: 'source', label: 'Source', icon: 'github' },
  { id: 'build', label: 'Build & Package', icon: 'codebuild' },
  { id: 'version', label: 'Version Select', icon: 'terminal' },
  { id: 'deployQa', label: 'Deploy QA', icon: 'codepipeline' },
  { id: 'approval', label: 'Approval', icon: 'lock' },
  { id: 'deployProd', label: 'Deploy Prod', icon: 'codepipeline' },
] as const;

export const ROLLBACK_STAGES = [
  { id: 'selectVersion', label: 'Select Version' },
  { id: 'rollbackQa', label: 'QA Rollback' },
  { id: 'approvalProd', label: 'Approval' },
  { id: 'rollbackProd', label: 'PROD Rollback' },
] as const;

export const SERVICE_TYPES = [
  { type: 'lambda', label: 'Lambda', color: '#FF8C00', icon: 'lambda' },
  { type: 'lex', label: 'Lex Bot', color: '#448AFF', icon: 'lex' },
  { type: 'connect-flow', label: 'Contact Flow', color: '#00E676', icon: 'connect-flow' },
  { type: 'queue', label: 'Queue', color: '#B388FF', icon: 'queue' },
  { type: 'prompt', label: 'Prompt', color: '#FFBF00', icon: 'prompt' },
  { type: 'hours', label: 'Hours of Op', color: '#FF6E40', icon: 'hours' },
] as const;

export const ACCOUNTS = {
  dev: {
    label: 'DEV',
    accountId: '890742601094',
    instanceId: 'da93a450-a1b3-44ee-9228-dd171ccbd9bf',
    color: '#448AFF',
  },
  qa: {
    label: 'QA',
    accountId: '807633602099',
    instanceId: '183babc4-ab9e-458e-96e0-08ace6ca048b',
    color: '#FF8C00',
  },
  prod: {
    label: 'PROD',
    accountId: '717694551321',
    instanceId: '9540a0b6-2aa3-4d8a-b39a-0603137ba5ff',
    color: '#00E676',
  },
} as const;

export const SAMPLE_ARNS = {
  lambda: 'arn:aws:lambda:us-east-1:890742601094:function:SCCAC-CreateMessagingSession',
  lex: 'arn:aws:lex:us-east-1:890742601094:bot-alias/URM9CKZKS6/TSTALIASID',
  flow: 'arn:aws:connect:us-east-1:890742601094:instance/da93a450/contact-flow/6c0921ae',
  queue: 'arn:aws:connect:us-east-1:890742601094:instance/da93a450/queue/f4b30567',
  prompt: 'arn:aws:connect:us-east-1:890742601094:instance/da93a450/prompt/d0aae932',
  hours: 'arn:aws:connect:us-east-1:890742601094:instance/da93a450/operating-hours/c4a3ac02',
} as const;

export const SPRING_CONFIG = {
  damping: 15,
  mass: 0.5,
  stiffness: 80,
} as const;

export const SPRING_FAST = {
  damping: 20,
  mass: 0.3,
  stiffness: 120,
} as const;
