import { defineStore } from "pinia";
import { ref } from "vue";

export const useUserInfoStore = defineStore('userInfo',() => {
    //定义状态相关内容
    const info = ref({
        password: '' // 确保 password 字段存在
    });

    const setInfo = (newInfo) => {
        // info.value = newInfo;
        info.value = {
            ...info.value, // 保留现有信息
            ...newInfo // 更新新信息
        };
    }

    const removeInfo = () => {
        info.value = {
            password: '' // 清空 password 字段
        };
    }

    return { info, setInfo, removeInfo }
},{
    persist: true //pinia持久化存储
});