<template>
    <page>
        <template #title>
            <div class="title-card">
                <h3>Informasi Bahan Ajar</h3>
                <div class="subtitle">Sistem Informasi Tiras dan Transaksi Bahan Ajar</div>
            </div>
        </template>

        <template #content>
            <div class="main-card">
                <div class="stok-container">
                    <div class="table-container">

                        <div class="table-title">
                            <h3>Data Stok Bahan Ajar</h3>
                            <button class="btn btn-primary" @click="addStock()">
                                <i class="fa-solid fa-plus"></i> Bahan Ajar
                            </button>
                        </div>

                        <div class="filter-container">
                            <div class="left-filter">
                                <div class="filter-group">
                                    <label>UPBJJ</label>
                                    <select v-model="selectedUpbjj">
                                        <option value="">Semua UPBJJ</option>
                                        <option v-for="(upbjj, index) in upbjjList" :key="index" :value="upbjj">
                                            {{ upbjj }}
                                        </option>
                                    </select>
                                </div>

                                <div class="filter-group" v-show="selectedUpbjj && filteredStok.length > 0">
                                    <label>Kategori</label>
                                    <select v-model="selectedKategori">
                                        <option value="">Semua Kategori</option>
                                        <option v-for="(kategori, index) in filteredKategoriList" :key="index"
                                            :value="kategori">{{ kategori }}</option>
                                    </select>
                                </div>

                                <div class="filter-group" v-show="filteredStok.length > 0">
                                    <label>Urutkan</label>
                                    <select v-model="sortBy">
                                        <option value="">Default</option>
                                        <option v-for="{ key, value } in sortList" :key="key" :value="key">{{ value }}
                                        </option>
                                    </select>
                                </div>

                                <div class="filter-group" v-show="filteredStok.length > 0">
                                    <input type="checkbox" v-model="isSafetyStock">
                                    <span>Hanya Stok Menipis</span>
                                </div>
                            </div>

                            <div class="right-filter"
                                v-if="selectedUpbjj || selectedKategori || sortBy || isSafetyStock">
                                <a @click="resetFilters"><i class="fa-solid fa-rotate-left"></i>Reset</a>
                            </div>

                        </div>

                        <table>
                            <thead>
                                <tr>
                                    <th>Kode/Judul</th>
                                    <th>Kategori</th>
                                    <th>UPBJJ</th>
                                    <th>Lokasi Rak</th>
                                    <th>Harga</th>
                                    <th>Stok Terkini</th>
                                    <th>Stok Aman</th>
                                    <th class="th-center">Status</th>
                                    <th class="th-center">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="item in filteredStok" :key="item.kode">
                                    <td>{{ item.kode }}/{{ item.judul }}</td>
                                    <td>{{ item.kategori }}</td>
                                    <td>{{ item.upbjj }}</td>
                                    <td>{{ item.lokasiRak }}</td>
                                    <td>Rp{{ item.harga.toLocaleString('id-ID') }}</td>
                                    <td>{{ item.qty }} buah</td>
                                    <td>{{ item.safety }} buah</td>
                                    <td class="td-center">
                                        <span class="status-tooltip-wrapper" :class="'badge badge-' + safetyClass(item)"
                                            @mouseenter="hoveredKode = item.kode" @mouseleave="hoveredKode = null">
                                            {{ safetyStatus(item) }}
                                            <div class="tooltip-box"
                                                v-show="hoveredKode === item.kode && item.catatanHTML"
                                                v-html="item.catatanHTML"></div>
                                        </span>
                                    </td>
                                    <td class="td-center">
                                        <button class="btn btn-sm btn-warning" @click="editStock(item)"
                                            style="margin-right: 5px; margin-bottom: 5px;"><i
                                                class="fa-solid fa-pen-to-square"></i></button>
                                        <button class="btn btn-sm btn-danger" @click="deleteStock(item)"><i
                                                class="fa-solid fa-trash"></i></button>
                                    </td>
                                </tr>
                                <tr v-if="filteredStok.length === 0">
                                    <td colspan="10" style="text-align: center">Tidak ada data</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </template>
    </page>
</template>

<script setup>
import page from '@/components/page.vue'
import Swal from 'sweetalert2'
import dataBahanAjar from '@/data/dataBahanAjar.json'
import { computed, ref } from 'vue'

const upbjjList = dataBahanAjar.upbjjList
const kategoriList = dataBahanAjar.kategoriList
const stok = ref(dataBahanAjar.stok)

const sortList = [
    { key: "judul", value: "Judul" },
    { key: "qty", value: "Stok" },
    { key: "harga", value: "Harga" }
]

const selectedUpbjj = ref('')
const selectedKategori = ref('')
const isSafetyStock = ref(false)
const sortBy = ref('')
const hoveredKode = ref(null)

const filteredKategoriList = computed(() => {
    if (!selectedUpbjj.value) return []

    const kategoriSet = stok.value
        .filter(item => item.upbjj === selectedUpbjj.value)
        .map(item => item.kategori)

    return [...new Set(kategoriSet)]
})

const filteredStok = computed(() => {
    let result = stok.value

    if (selectedUpbjj.value) {
        result = result.filter(item => item.upbjj === selectedUpbjj.value)
    }

    if (selectedKategori.value) {
        result = result.filter(item => item.kategori === selectedKategori.value)
    }

    if (isSafetyStock.value) {
        result = result.filter(item => item.qty <= item.safety || item.qty === 0)
    }

    if (sortBy.value === "judul") {
        result = result.slice().sort((a, b) => a.judul.localeCompare(b.judul))
    } else if (sortBy.value === "qty") {
        result = result.slice().sort((a, b) => a.qty - b.qty)
    } else if (sortBy.value === "harga") {
        result = result.slice().sort((a, b) => a.harga - b.harga)
    }

    return result
})

const resetFilters = () => {
    selectedUpbjj.value = ''
    selectedKategori.value = ''
    isSafetyStock.value = false
    sortBy.value = ''
}

const safetyStatus = (item) => {
    if (item.qty === 0) {
        return "Habis"
    } else if (item.qty <= item.safety) {
        return "Menipis"
    } else {
        return "Aman"
    }
}

const safetyClass = (item) => {
    if (item.qty === 0) {
        return "danger"
    } else if (item.qty <= item.safety) {
        return "warning"
    } else {
        return "success"
    }
}

const validateFormFields = () => {
    const requiredFields = ['kode', 'judul', 'kategori', 'upbjj', 'lokasiRak', 'harga', 'qty', 'safety']
    let isValid = true

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId)
        if (field) {
            const value = field.value.trim()
            const inputGroup = field.closest('.input-group')
            const errorMsg = inputGroup?.querySelector('.error-message')

            if (!value) {
                field.classList.add('is-invalid')
                if (errorMsg) errorMsg.style.display = 'block'
                isValid = false
            } else {
                field.classList.remove('is-invalid')
                if (errorMsg) errorMsg.style.display = 'none'
            }
        }
    })

    return isValid
}

const setupFormValidation = () => {
    const requiredFields = ['kode', 'judul', 'kategori', 'upbjj', 'lokasiRak', 'harga', 'qty', 'safety']

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId)
        if (field) {
            field.addEventListener('blur', () => {
                const value = field.value.trim()
                const inputGroup = field.closest('.input-group')
                const errorMsg = inputGroup?.querySelector('.error-message')

                if (!value) {
                    field.classList.add('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'block'
                } else {
                    field.classList.remove('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'none'
                }
            })

            field.addEventListener('input', () => {
                const value = field.value.trim()
                const inputGroup = field.closest('.input-group')
                const errorMsg = inputGroup?.querySelector('.error-message')

                if (value) {
                    field.classList.remove('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'none'
                }
            })

            field.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault()
                    if (validateFormFields()) {
                        document.querySelector('.swal-confirm-btn')?.click()
                    }
                }
            })
        }
    })
}

const addStock = async () => {
    const upbjjOptions = upbjjList
        .map(upbjj => `<option value="${upbjj}">${upbjj}</option>`)
        .join("")

    const kategoriOptions = kategoriList
        .map(kategori => `<option value="${kategori}">${kategori}</option>`)
        .join("")

    const { value: formValues } = await Swal.fire({
        title: "Tambah Bahan Ajar",
        width: 600,
        html: `
                    <div class="swal-form-container">
                        <div class="input-group">
                            <label for="kode">Kode Bahan Ajar <span class="required-mark">*</span></label>
                            <input type="text" id="kode" placeholder="Masukkan kode bahan ajar">
                            <div class="error-message" style="display: none;">Kode wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="judul">Judul Bahan Ajar <span class="required-mark">*</span></label>
                            <input type="text" id="judul" placeholder="Masukkan judul bahan ajar">
                            <div class="error-message" style="display: none;">Judul wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="kategori">Kategori <span class="required-mark">*</span></label>
                            <select id="kategori">
                                <option value="">Pilih Kategori</option>${kategoriOptions}
                            </select>
                            <div class="error-message" style="display: none;">Kategori wajib dipilih</div>
                        </div>
                        <div class="input-group">
                            <label for="upbjj">UPBJJ <span class="required-mark">*</span></label>
                            <select id="upbjj">
                                <option value="">Pilih UPBJJ</option>${upbjjOptions}
                            </select>
                            <div class="error-message" style="display: none;">UPBJJ wajib dipilih</div>
                        </div>
                        <div class="input-group">
                            <label for="lokasiRak">Lokasi Rak <span class="required-mark">*</span></label>
                            <input type="text" id="lokasiRak" placeholder="Masukkan lokasi rak">
                            <div class="error-message" style="display: none;">Lokasi Rak wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="harga">Harga <span class="required-mark">*</span></label>
                            <input type="number" id="harga" placeholder="Masukkan harga">
                            <div class="error-message" style="display: none;">Harga wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="qty">Jumlah <span class="required-mark">*</span></label>
                            <input type="number" id="qty" placeholder="Masukkan jumlah stok">
                            <div class="error-message" style="display: none;">Jumlah wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="safety">Safety Stock <span class="required-mark">*</span></label>
                            <input type="number" id="safety" placeholder="Masukkan safety stock">
                            <div class="error-message" style="display: none;">Safety Stock wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="catatanHTML">Catatan</label>
                            <textarea id="catatanHTML" placeholder="Masukkan catatan (opsional)"></textarea>
                        </div>
                    </div>
                `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: "Simpan",
        cancelButtonText: "Batal",
        customClass: {
            htmlContainer: 'swal-custom-form',
            confirmButton: 'swal-confirm-btn',
            cancelButton: 'swal-cancel-btn'
        },
        didOpen: (modal) => {
            setupFormValidation()
        },
        preConfirm: () => {
            if (!validateFormFields()) {
                return false
            }

            return {
                kode: document.getElementById("kode").value,
                judul: document.getElementById("judul").value,
                kategori: document.getElementById("kategori").value,
                upbjj: document.getElementById("upbjj").value,
                lokasiRak: document.getElementById("lokasiRak").value,
                harga: Number(document.getElementById("harga").value),
                qty: Number(document.getElementById("qty").value),
                safety: Number(document.getElementById("safety").value),
                catatanHTML: document.getElementById("catatanHTML").value
            }
        }
    })

    if (formValues) {
        if (stok.value.some(item => item.kode === formValues.kode)) {
            Swal.fire({
                title: "Gagal",
                text: "Kode sudah ada!",
                icon: "error",
                showConfirmButton: false,
                timer: 2000
            })
            return
        }

        stok.value.push(formValues)
        Swal.fire({
            title: "Berhasil",
            text: "Bahan ajar berhasil ditambahkan!",
            icon: "success",
            showConfirmButton: false,
            timer: 2000
        })
    }
}

const validateEditFormFields = () => {
    const requiredFields = ['judul', 'kategori', 'upbjj', 'lokasiRak', 'harga', 'qty', 'safety']
    let isValid = true

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId)
        if (field) {
            const value = field.value.trim()
            const inputGroup = field.closest('.input-group')
            const errorMsg = inputGroup?.querySelector('.error-message')

            if (!value) {
                field.classList.add('is-invalid')
                if (errorMsg) errorMsg.style.display = 'block'
                isValid = false
            } else {
                field.classList.remove('is-invalid')
                if (errorMsg) errorMsg.style.display = 'none'
            }
        }
    })

    return isValid
}

const setupEditFormValidation = () => {
    const requiredFields = ['judul', 'kategori', 'upbjj', 'lokasiRak', 'harga', 'qty', 'safety']

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId)
        if (field) {
            field.addEventListener('blur', () => {
                const value = field.value.trim()
                const inputGroup = field.closest('.input-group')
                const errorMsg = inputGroup?.querySelector('.error-message')

                if (!value) {
                    field.classList.add('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'block'
                } else {
                    field.classList.remove('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'none'
                }
            })

            field.addEventListener('input', () => {
                const value = field.value.trim()
                const inputGroup = field.closest('.input-group')
                const errorMsg = inputGroup?.querySelector('.error-message')

                if (value) {
                    field.classList.remove('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'none'
                }
            })

            field.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault()
                    if (validateEditFormFields()) {
                        document.querySelector('.swal-confirm-btn')?.click()
                    }
                }
            })
        }
    })
}

const editStock = async (item) => {
    const upbjjOptions = upbjjList
        .map(upbjj => `<option value="${upbjj}" ${upbjj === item.upbjj ? "selected" : ""}>${upbjj}</option>`)
        .join("")

    const kategoriOptions = kategoriList
        .map(kategori => `<option value="${kategori}" ${kategori === item.kategori ? "selected" : ""}>${kategori}</option>`)
        .join("")

    const { value: formValues } = await Swal.fire({
        title: "Edit Bahan Ajar",
        width: 600,
        html: `
                    <div class="swal-form-container">
                        <div class="input-group">
                            <label for="judul">Judul Bahan Ajar <span class="required-mark">*</span></label>
                            <input type="text" id="judul" value="${item.judul}">
                            <div class="error-message" style="display: none;">Judul wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="kategori">Kategori <span class="required-mark">*</span></label>
                            <select id="kategori">${kategoriOptions}</select>
                            <div class="error-message" style="display: none;">Kategori wajib dipilih</div>
                        </div>
                        <div class="input-group">
                            <label for="upbjj">UPBJJ <span class="required-mark">*</span></label>
                            <select id="upbjj">${upbjjOptions}</select>
                            <div class="error-message" style="display: none;">UPBJJ wajib dipilih</div>
                        </div>
                        <div class="input-group">
                            <label for="lokasiRak">Lokasi Rak <span class="required-mark">*</span></label>
                            <input type="text" id="lokasiRak" value="${item.lokasiRak}">
                            <div class="error-message" style="display: none;">Lokasi Rak wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="harga">Harga <span class="required-mark">*</span></label>
                            <input type="number" id="harga" value="${item.harga}">
                            <div class="error-message" style="display: none;">Harga wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="qty">Jumlah <span class="required-mark">*</span></label>
                            <input type="number" id="qty" value="${item.qty}">
                            <div class="error-message" style="display: none;">Jumlah wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="safety">Safety Stock <span class="required-mark">*</span></label>
                            <input type="number" id="safety" value="${item.safety}">
                            <div class="error-message" style="display: none;">Safety Stock wajib diisi</div>
                        </div>
                        <div class="input-group">
                            <label for="catatanHTML">Catatan</label>
                            <textarea id="catatanHTML"  placeholder="Masukkan catatan (opsional)">${item.catatanHTML || ""}</textarea>
                        </div>
                    </div>
                `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: "Simpan",
        cancelButtonText: "Batal",
        customClass: {
            htmlContainer: 'swal-custom-form',
            confirmButton: 'swal-confirm-btn',
            cancelButton: 'swal-cancel-btn'
        },
        didOpen: (modal) => {
            setupEditFormValidation()
        },
        preConfirm: () => {
            if (!validateEditFormFields()) {
                return false
            }

            return {
                kode: item.kode,
                judul: document.getElementById("judul").value,
                kategori: document.getElementById("kategori").value,
                upbjj: document.getElementById("upbjj").value,
                lokasiRak: document.getElementById("lokasiRak").value,
                harga: Number(document.getElementById("harga").value),
                qty: Number(document.getElementById("qty").value),
                safety: Number(document.getElementById("safety").value),
                catatanHTML: document.getElementById("catatanHTML").value
            }
        }
    })

    if (formValues) {
        Object.assign(item, formValues)
        Swal.fire({
            title: "Berhasil",
            text: "Bahan ajar berhasil diperbarui!",
            icon: "success",
            showConfirmButton: false,
            timer: 2000
        })
    }
}

const deleteStock = (item) => {
    Swal.fire({
        title: "Hapus Bahan Ajar",
        text: `Apakah Anda yakin ingin menghapus "${item.judul}"?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Ya, hapus",
        cancelButtonText: "Batal",
        customClass: {
            confirmButton: 'swal-delete-btn',
            cancelButton: 'swal-cancel-btn'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const index = stok.value.findIndex(s => s.kode === item.kode)
            if (index > -1) {
                stok.value.splice(index, 1)
            }
            Swal.fire({
                title: "Berhasil",
                text: "Bahan ajar telah dihapus.",
                icon: "success",
                showConfirmButton: false,
                timer: 2000
            })
        }
    })
}
</script>

<style scoped>
.filter-container,
table {
    font-size: 0.9rem;
}

.status-tooltip-wrapper {
    position: relative;
    cursor: pointer;
}

.tooltip-box {
    position: absolute;
    top: 125%;
    left: 50%;
    transform: translateX(-50%);
    background: var(--secondary-color-hover);
    color: var(--text-light-color);
    padding: 8px 12px;
    font-size: 0.8rem;
    border-radius: var(--border-radius);
    white-space: nowrap;
    z-index: 10;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
}

.tooltip-box::after {
    content: "";
    position: absolute;
    top: -8px;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-bottom: 8px solid var(--secondary-color-hover);
}
</style>

<style>
.swal-form-container {
    text-align: left;
}

.input-group {
    margin-bottom: 16px;
    position: relative;
}

.input-group label {
    display: block;
    margin-bottom: 6px;
    font-weight: 500;
    font-size: 0.95rem;
    color: var(--dark-color);
}

.required-mark {
    color: var(--danger-color);
    font-weight: bold;
}

.input-group input,
.input-group select,
.input-group textarea {
    width: 100%;
    padding: 8px 12px;
    border: 1.5px solid var(--border-color);
    border-radius: 4px;
    font-size: 0.95rem;
    font-family: inherit;
    transition: all 0.3s ease;
    box-sizing: border-box;
}

.input-group input:focus,
.input-group select:focus,
.input-group textarea:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.input-group input.is-invalid,
.input-group select.is-invalid,
.input-group textarea.is-invalid {
    border-color: var(--danger-color);
    box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}

.error-message {
    display: none;
    font-size: 0.85rem;
    color: var(--danger-color);
    margin-top: 4px;
    font-weight: 500;
}

.swal-custom-form {
    max-height: 500px;
    overflow-y: auto;
    padding: 0 10px;
}
</style>