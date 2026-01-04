//导入axios
import axios from "axios";
import { ElMessage } from 'element-plus';

//定义一个变量，记录公共的前缀，baseURL
// const baseURL = 'http://localhost:8080';
const baseURL = '/api'; //解决跨域请求问题，vite.config.js里具体解决
const instance = axios.create({baseURL});

import { useTokenStore } from "@/stores/token";

//添加请求拦截器
instance.interceptors.request.use(
    (config) => {
        //请求前的回调
        //添加token
        const tokenStore = useTokenStore();
        if (tokenStore.token) {
            config.headers.Authorization = tokenStore.token;
        }
        return config;
    },
    (err) => {
        //请求错误的回调
        Promise.reject(err);
    }
)

/* import { useRouter } from "vue-router";
const router = useRouter(); */

import router from '@/router'

//添加响应拦截器
instance.interceptors.response.use(
    result => {
        //判断业务状态码
        if (result.data.code === 0) {
            return result.data;
        }

        //操作失败
        // alert(result.data.msg?result.data.msg : '服务器异常');
        ElMessage.error(result.data.msg? result.data.msg : '服务器异常');
        //异步操作的状态转换为失败
        return Promise.reject(result.data);
    },
    err => {
        /* 未登录统一处理 */
        //判断响应状态码，如果为401,则证明未登录，提示请登录，并跳转到登陆页面
        if (err.response.status === 401) {
            ElMessage.error('请先登录')
            router.push('/login')
        } else {
            ElMessage.error('服务异常')
        }
        return Promise.reject(err);//异步的状态转化为失败的状态
    }
)

//导出(暴露)请求实例
export default instance;