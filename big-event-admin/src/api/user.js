import request from '@/utils/request'

//登录相关
export const userRegisterService = ({ username, password, repassword }) =>
  request.post('/api/reg', { username, password, repassword })

export const userLoginService = ({ username, password }) =>
  request.post('/api/login', { username, password })

//获取用户相关信息
export const userGetInfo = () => request.get('/my/userinfo')

//更新用户信息
export const updateUserInfo = (data) => request.put('/my/userinfo', data)

//更新头像
export const uploadAvatar = (avatar) =>
  request.patch('/my/update/avatar', { avatar })

//更新密码
export const updatePassword = ({ old_pwd, new_pwd, re_pwd }) =>
  request.patch('/my/updatepwd', { old_pwd, new_pwd, re_pwd })
