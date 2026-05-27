<template>
    <div class="container login">
        <div class="card card-login">

            <div class="login-logo-container">
                <img src="@/assets/img/logo-ut.png" alt="Logo" class="login-logo">

            </div>

            <h2 class="login-title">SITTA</h2>

            <form @submit.prevent="handleLogin">
                <div class="input-group">
                    <label for="email">Email</label>
                    <input type="email" v-model="email" placeholder="email@ut.ac.id" required>
                </div>

                <div class="input-group">
                    <label for="password">Password</label>
                    <input type="password" v-model="password" placeholder="******" required>
                </div>

                <div class="text-right">
                    <a href="#" @click.prevent="handleForgotPassword">Lupa Password?</a>
                </div>

                <button type="submit" class="btn btn-primary btn-large">Login</button>
            </form>

            <div class="text-center">
                <span>Belum punya akun? <a href="#" @click.prevent="handleRegister">Daftar</a></span>
            </div>
        </div>

    </div>
</template>

<script setup>
import { ref } from 'vue'
import dataUsers from '@/data/dataUser.json'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')

const handleLogin = () => {
    const user = dataUsers.users.find(du => du.email === email.value && du.password === password.value)

    if (user) {
        sessionStorage.setItem('user', user.nama)

        Swal.fire({
            title: "Login Berhasil",
            text: `Selamat datang, ${user.nama}!`,
            icon: "success",
            showConfirmButton: false,
            timer: 1500
        }).then(() => router.push('/'))
    } else {
        email.value = ''
        password.value = ''

        Swal.fire({
            title: "Login Gagal",
            text: "Email atau password salah. Silakan coba lagi.",
            icon: "error",
            showConfirmButton: false,
            timer: 1500
        })
    }
}

const handleForgotPassword = () => {
    Swal.fire({
        title: "Lupa Password",
        text: "Fitur lupa password belum tersedia. Silakan hubungi admin untuk reset password.",
        icon: "info",
        confirmButtonText: "Tutup",
        customClass: {
            confirmButton: 'swal-confirm-btn',
        }
    })
}

const handleRegister = () => {
    Swal.fire({
        title: "Daftar Akun",
        text: "Fitur pendaftaran belum tersedia. Silakan hubungi admin untuk mendaftar.",
        icon: "info",
        confirmButtonText: "Tutup",
        customClass: {
            confirmButton: 'swal-confirm-btn',
        }
    })
}
</script>