import { dayjs } from 'element-plus'

//内置dayjs
export const formatTime = (time) =>
  dayjs(time).format('YYYY年MM月DD日 HH:mm:ss')
