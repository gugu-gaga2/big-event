<script setup>
import { ref } from 'vue';
import { ElMessage } from 'element-plus';
import {useUserInfoStore} from '@/stores/userInfo.js'
const userInfoStore = useUserInfoStore();

import { useRouter } from 'vue-router';
const router = useRouter();

//定义密码数据模型
const passwordData = ref({
    old_pwd: '',
    new_pwd: '',
    re_pwd: ''
})
//校验密码的函数
const checkRePassword = (rule,value,callback) => {
    if(value !== passwordData.value.new_pwd) {
        callback(new Error('请确保两次输入的密码一样'));
    } else {
        callback();
    }
}
//定义校验表单
const rules = {
    old_pwd: [
        {required: true, message: '请输入密码', trigger: 'blur'},
        {min: 5, max: 16, message: '长度为5~16位非空字符', trigger: 'blur'}
    ],
    new_pwd: [
        {required: true, message: '请输入密码', trigger: 'blur'},
        {min: 5, max: 16, message: '长度为5~16位非空字符', trigger: 'blur'}
    ],
    re_pwd: [
        {validator: checkRePassword, trigger: 'blur'}
    ]
}

//修改密码
import { userResetPasswordService } from '@/api/user';
const resetUserPassword = async() => { 
    console.log(userInfoStore.info.password);
    // 判断用户当前密码与输入的原密码是否一致
    if (userInfoStore.info.password !== passwordData.value.old_pwd) {
        // 原密码错误
        ElMessage.error('原密码错误');
        clearPasswordData(); // 清空所有输入框
        return; // 退出方法
    }

    // 判断新密码是否与原密码一致
    if (passwordData.value.new_pwd === passwordData.value.old_pwd) {
        // 新密码与原密码一致
        ElMessage.error('新密码与原密码一致，请重新输入');
        passwordData.value.new_pwd = ''; // 清空新密码
        passwordData.value.re_pwd = ''; // 清空确认密码
        return; // 退出方法
    }
    //调用接口
    let result = await userResetPasswordService(passwordData.value);
    ElMessage.success(result.msg ? result.msg : '修改成功');

    //修改pinia中的数据
    userInfoStore.info.password = passwordData.value.new_pwd;
    console.log(userInfoStore.info.password);
    

    clearPasswordData();

    router.push('/')
    
}

//清空密码数据模型
const clearPasswordData = () => {
    passwordData.value.old_pwd = '';
    passwordData.value.new_pwd = '';
    passwordData.value.re_pwd = '';
}

</script>

<template>
    <el-card class="page-container">
        <template #header>
            <div class="header">
                <span>重置密码</span>
            </div>
        </template>
        <el-row>
            <el-col :span="12">
                <el-form :model="passwordData" :rules="rules" label-width="100px" size="large">
                    <el-form-item label="原密码" prop="oldPassword">
                        <el-input type="password" v-model="passwordData.old_pwd"></el-input>
                    </el-form-item>
                    <el-form-item label="新密码" prop="newPassword">
                        <el-input type="password" v-model="passwordData.new_pwd"></el-input>
                    </el-form-item>
                    <el-form-item label="确认新密码" prop="rePassword">
                        <el-input type="password" v-model="passwordData.re_pwd"></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" @click="resetUserPassword">修改密码</el-button>
                        <el-button  @click="clearPasswordData">重置</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
    </el-card>
</template>

<style lang="scss" scoped>

</style>