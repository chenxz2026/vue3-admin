import request from '@/utils/request'

//获取文章分类列表
export const getChannelList = () => request.get('/my/cate/list')

//新增文章分类
export const addChannelList = (data) => request.post('/my/cate/add', data)

//更新文章分类
export const updateChannelList = (data) => request.put('/my/cate/info', data)

//删除文章分类
export const deleteChannelList = (id) =>
  request.delete('/my/cate/del', {
    params: {
      id
    }
  })

//文章
//获取文章列表
export const getArtListService = (params) =>
  request.get('/my/article/list', { params })

//获取文章详情
export const getArtInfoService = (id) =>
  request.get('/my/article/info', { params: { id } })

//发布文章
export const addArtService = (data) => request.post('/my/article/add', data)

//编辑文章
export const updateArtService = (data) => request.put('/my/article/info', data)

//删除文章
export const deleteArt = (id) =>
  request.delete('/my/article/info', { params: { id } })
