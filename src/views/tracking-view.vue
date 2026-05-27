<template>
    <page>
        <template #title>
            <div class="title-card title-button">
                <div>
                    <h3>
                        {{ addTrackingDataView ? 'Tambah Pengiriman' : 'Tracking Pengiriman' }}
                    </h3>
                    <div class="subtitle">Sistem Informasi Tiras dan Transaksi Bahan Ajar</div>
                </div>

                <button class="btn btn-secondary" @click="toggleView">
                    {{ addTrackingDataView ? 'Lacak Delivery Order' : 'Tambah Delivery Order' }}
                </button>
            </div>

        </template>

        <template #content>
            <div class="main-card">
                <div class="add-tracking-container" v-if="addTrackingDataView">
                    <div class="input-do-container">
                        <h4>Tambah Delivery Order</h4>
                        <form @submit.prevent="addDeliveryOrder">
                            <div class="scrollable-form">
                                <div class="input-group">
                                    <label>Nomor DO</label>
                                    <input type="text" :value="counterNomorDeliveryOrder" disabled>
                                </div>

                                <div class="input-group">
                                    <label>NIM <span class="required-mark">*</span></label>
                                    <input type="text" id="nim" v-model="deliveryOrder.nim">
                                    <div class="error-message" style="display: none;">NIM wajib diisi</div>
                                </div>

                                <div class="input-group">
                                    <label>Nama <span class="required-mark">*</span></label>
                                    <input type="text" id="nama" v-model="deliveryOrder.nama">
                                    <div class="error-message" style="display: none;">Nama wajib diisi</div>
                                </div>

                                <div class="input-group">
                                    <label>Ekspedisi <span class="required-mark">*</span></label>
                                    <select id="ekspedisi" v-model="deliveryOrder.ekspedisi">
                                        <option disabled value="">Pilih Ekspedisi</option>
                                        <option v-for="(pengiriman, index) in pengirimanList" :key="index"
                                            :value="pengiriman.kode">
                                            {{ pengiriman.nama }}
                                        </option>
                                    </select>
                                    <div class="error-message" style="display: none;">Ekspedisi wajib dipilih</div>
                                </div>

                                <div class="input-group">
                                    <label>Paket Bahan Ajar <span class="required-mark">*</span></label>
                                    <select id="paket" v-model="deliveryOrder.paket">
                                        <option disabled value="">Pilih Paket</option>
                                        <option v-for="(paket, index) in paketList" :key="index" :value="paket.kode">
                                            {{ paket.kode }} - {{ paket.nama }}
                                        </option>
                                    </select>
                                    <div class="error-message" style="display: none;">Paket wajib dipilih</div>
                                </div>

                                <div class="input-group">
                                    <label>Tanggal Kirim <span class="required-mark">*</span></label>
                                    <input type="date" id="tanggalKirim" v-model="deliveryOrder.tanggalKirim" />
                                    <div class="error-message" style="display: none;">Tanggal Kirim wajib diisi</div>
                                </div>
                            </div>

                            <div v-if="selectedPaket || selectedPengiriman" class="package-detail">
                                <h4>Detail Paket</h4>
                                <template v-if="selectedPengiriman">
                                    <p>Ekspedisi: <b>{{ ekspedisiFormatted }}</b></p>
                                </template>
                                <template v-if="selectedPaket">
                                    <p>Bahan Ajar:</p>
                                    <ol>
                                        <li v-for="(item, index) in selectedPaket.isi" :key="index"><b>{{ item }}</b>
                                        </li>
                                    </ol>
                                    <p>
                                        Total Harga: <b>{{ selectedPaket.harga ? 'Rp' +
                                            selectedPaket.harga.toLocaleString('id-ID') : '-' }}</b>
                                    </p>
                                </template>
                            </div>

                            <button type="submit" class="btn btn-primary btn-large">Tambah</button>
                        </form>
                    </div>

                    <div class="list-do-table">
                        <h3>Daftar Delivery Order</h3>
                        <table>
                            <thead>
                                <tr>
                                    <th>Nomor DO</th>
                                    <th>NIM</th>
                                    <th>Nama</th>
                                    <th>Ekspedisi</th>
                                    <th>Paket</th>
                                    <th>Tanggal Kirim</th>
                                    <th>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(item, key) in trackingList" :key="key">
                                    <td class="text-left">
                                        <span class="do-link" @click="addPerjalanan(key)"
                                            :title="`Tambah perjalanan untuk ${key}`">
                                            {{ key }}
                                        </span>
                                    </td>
                                    <td>{{ item.nim }}</td>
                                    <td>{{ item.nama }}</td>
                                    <td>{{ item.ekspedisi }}</td>
                                    <td>{{ item.paket }}</td>
                                    <td>{{ formatDateToIndonesian(item.tanggalKirim) }}</td>
                                    <td>{{ item.total ? 'Rp' + item.total.toLocaleString('id-ID') : '-' }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="tracking-container" v-else>
                    <div class="tracking-title">
                        <h3>Pantau Pengiriman Bahan Ajar</h3>
                        <p>Masukkan Nomor Delivery Order. Contoh: 2026012345.</p>
                    </div>

                    <div class="tracking-input">
                        <input type="text" v-model="findNomorDO" @keyup.enter="handleTrackingData"
                            placeholder="Nomor Delivery Order">
                        <button class="btn btn-primary" @click.prevent="handleTrackingData">
                            <i class="fa-solid fa-magnifying-glass"></i>Lacak
                        </button>
                    </div>
                    <div class="tracking-result" v-if="trackedData">
                        <div class="tracking-card">
                            <div class="tracking-card-header">
                                <h2>Detail Pengiriman</h2>
                                <span class="status-badge">{{ trackedData.status }}</span>
                            </div>

                            <div class="info-grid">
                                <div class="info-item">
                                    <span class="info-label">No. DO</span>
                                    <span class="info-value">{{ trackedData.nomorDO }}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Penerima</span>
                                    <span class="info-value">{{ trackedData.nama }}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Ekspedisi</span>
                                    <span class="info-value">{{ trackedData.ekspedisi }}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Tanggal Kirim</span>
                                    <span class="info-value">{{ formatDateToIndonesian(trackedData.tanggal) }}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Paket</span>
                                    <span class="info-value">{{ trackedData.paket }}</span>
                                </div>
                                <div class="info-item">
                                    <span class="info-label">Total</span>
                                    <span class="info-value">{{ trackedData.total }}</span>
                                </div>
                            </div>

                            <div class="timeline-container">
                                <h3 class="timeline-title">Riwayat Perjalanan</h3>
                                <ul class="timeline">
                                    <li v-for="(item, index) in trackedData.timeline" :key="index"
                                        class="timeline-item">
                                        <div class="timeline-time">{{ item.waktu }}</div>
                                        <div class="timeline-desc">{{ item.keterangan }}</div>
                                    </li>
                                </ul>
                            </div>
                        </div>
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
import { computed, reactive, ref, watch, onMounted, onUnmounted } from 'vue'

const EKSPEDISI_NAME = "JNE"

const bulanIndonesia = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
]

const formatDateToIndonesian = (dateString) => {
    if (!dateString) return '-'

    let date
    if (typeof dateString === 'string') {
        date = new Date(dateString)

        if (isNaN(date.getTime()) && /\d+\/\d+\/\d+/.test(dateString)) {
            date = new Date(dateString)
        }
    } else {
        date = dateString
    }

    if (isNaN(date.getTime())) return dateString

    const day = date.getDate()
    const month = bulanIndonesia[date.getMonth()]
    const year = date.getFullYear()

    return `${day} ${month} ${year}`
}

const pengirimanList = dataBahanAjar.pengirimanList
const paketList = dataBahanAjar.paket

const transformTrackingData = () => {
    const transformed = {}
    if (Array.isArray(dataBahanAjar.tracking)) {
        dataBahanAjar.tracking.forEach(item => {
            Object.assign(transformed, item)
        })
    } else {
        return dataBahanAjar.tracking || {}
    }
    return transformed
}

const trackingList = ref(transformTrackingData())

const addTrackingDataView = ref(true)
const ekspedisiFormatted = ref('')

const findNomorDO = ref('')
const trackedData = ref(null)

const deliveryOrder = reactive({
    nim: '',
    nama: '',
    ekspedisi: '',
    paket: '',
    tanggalKirim: '',
    total: 0,
    status: ''
})

const selectedPaket = computed(() => paketList.find(paket => paket.kode === deliveryOrder.paket))
const selectedPengiriman = computed(() => pengirimanList.find(pengiriman => pengiriman.kode === deliveryOrder.ekspedisi))

const counterNomorDeliveryOrder = computed(() => {
    const tahun = new Date().getFullYear()
    const counter = Object.keys(trackingList.value).length + 1
    const counterString = String(counter).padStart(4, "0")
    return `DO${tahun}-${counterString}`
})

watch(selectedPaket, (newVal) => {
    let total = 0

    if (newVal) total = newVal.harga

    deliveryOrder.total = total
})

watch(selectedPengiriman, (newVal) => {
    if (newVal) {
        const tipe = newVal.nama.split(' ')[0]
        ekspedisiFormatted.value = `${EKSPEDISI_NAME} (${tipe})`
        deliveryOrder.ekspedisi = newVal.kode
    } else {
        ekspedisiFormatted.value = ''
    }
})

const validateDeliveryOrderForm = () => {
    const requiredFields = ['nim', 'nama', 'ekspedisi', 'paket', 'tanggalKirim']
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

const setupDeliveryOrderFormValidation = () => {
    const requiredFields = ['nim', 'nama', 'ekspedisi', 'paket', 'tanggalKirim']

    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId)
        if (field) {
            const handleBlur = () => {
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
            }

            const handleInput = () => {
                const value = field.value.trim()
                const inputGroup = field.closest('.input-group')
                const errorMsg = inputGroup?.querySelector('.error-message')

                if (value) {
                    field.classList.remove('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'none'
                }
            }

            const handleChange = () => {
                const value = field.value.trim()
                const inputGroup = field.closest('.input-group')
                const errorMsg = inputGroup?.querySelector('.error-message')

                if (value) {
                    field.classList.remove('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'none'
                }
            }

            const handleKeypress = (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault()
                    if (validateDeliveryOrderForm()) {
                        document.querySelector('form')?.dispatchEvent(new Event('submit'))
                    }
                }
            }

            field.removeEventListener('blur', field.handleBlur)
            field.removeEventListener('input', field.handleInput)
            field.removeEventListener('change', field.handleChange)
            field.removeEventListener('keypress', field.handleKeypress)

            field.handleBlur = handleBlur
            field.handleInput = handleInput
            field.handleChange = handleChange
            field.handleKeypress = handleKeypress

            field.addEventListener('blur', handleBlur)
            field.addEventListener('input', handleInput)
            field.addEventListener('change', handleChange)
            field.addEventListener('keypress', handleKeypress)
        }
    })
}

const toggleView = () => {
    addTrackingDataView.value = !addTrackingDataView.value
    if (!addTrackingDataView.value) {
        resetForm()
    }
}

const resetForm = () => {
    Object.assign(deliveryOrder, {
        nim: '',
        nama: '',
        ekspedisi: '',
        paket: '',
        tanggalKirim: '',
        total: 0,
        status: ''
    })

    ekspedisiFormatted.value = ''

    const requiredFields = ['nim', 'nama', 'ekspedisi', 'paket', 'tanggalKirim']
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId)
        if (field) {
            field.classList.remove('is-invalid')
            const errorMsg = field.closest('.input-group')?.querySelector('.error-message')
            if (errorMsg) errorMsg.style.display = 'none'
        }
    })
}

const addDeliveryOrder = () => {
    if (!validateDeliveryOrderForm()) {
        return
    }

    const nomorDeliveryOrder = counterNomorDeliveryOrder.value
    const newDeliveryOrder = {
        nim: deliveryOrder.nim,
        nama: deliveryOrder.nama,
        status: "Dalam Proses",
        ekspedisi: ekspedisiFormatted.value || deliveryOrder.ekspedisi,
        tanggalKirim: deliveryOrder.tanggalKirim,
        paket: deliveryOrder.paket,
        total: deliveryOrder.total,
        perjalanan: [
            {
                waktu: formatDate(new Date()),
                keterangan: "Penerimaan di Loket: TANGSEL"
            }
        ]
    }

    trackingList.value[nomorDeliveryOrder] = newDeliveryOrder

    Swal.fire({
        title: "Berhasil",
        text: `Delivery Order ${nomorDeliveryOrder} berhasil ditambahkan.`,
        icon: "success",
        showConfirmButton: false,
        timer: 1500
    })

    resetForm()
}

const addPerjalanan = async (nomorDO) => {
    const data = trackingList.value[nomorDO]
    if (!data) return

    const { value: formValues } = await Swal.fire({
        title: `Tambah Perjalanan`,
        width: 520,
        html: `
            <div class="swal-form-container">
                <p style="margin-bottom: 12px; color: #666; font-size: 0.9rem;">
                    <b>DO:</b> ${nomorDO} &nbsp;|&nbsp; <b>Penerima:</b> ${data.nama}
                </p>
                <div class="input-group">
                    <label for="do-keterangan">Keterangan <span class="required-mark">*</span></label>
                    <input type="text" id="do-keterangan" placeholder="Contoh: Paket tiba di Gudang Jakarta">
                    <div class="error-message" style="display: none;">Keterangan wajib diisi</div>
                </div>
                <div class="input-group">
                    <label for="do-status">Status Pengiriman <span class="required-mark">*</span></label>
                    <select id="do-status">
                        <option value="" disabled selected>Pilih Status</option>
                        <option value="Dalam Proses">Dalam Proses</option>
                        <option value="Dalam Perjalanan">Dalam Perjalanan</option>
                        <option value="Terkirim">Terkirim</option>
                        <option value="Gagal Kirim">Gagal Kirim</option>
                    </select>
                    <div class="error-message" style="display: none;">Status wajib dipilih</div>
                </div>
            </div>
        `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'Tambah',
        cancelButtonText: 'Batal',
        customClass: {
            htmlContainer: 'swal-custom-form',
            confirmButton: 'swal-confirm-btn',
            cancelButton: 'swal-cancel-btn'
        },
        preConfirm: () => {
            const keterangan = document.getElementById('do-keterangan').value.trim()
            const status = document.getElementById('do-status').value

            let isValid = true

            const fields = [
                { id: 'do-keterangan', val: keterangan },
                { id: 'do-status', val: status },
            ]

            fields.forEach(({ id, val }) => {
                const el = document.getElementById(id)
                const inputGroup = el.closest('.input-group')
                const errorMsg = inputGroup?.querySelector('.error-message')
                if (!val) {
                    el.classList.add('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'block'
                    isValid = false
                } else {
                    el.classList.remove('is-invalid')
                    if (errorMsg) errorMsg.style.display = 'none'
                }
            })

            if (!isValid) return false

            const waktuFormatted = formatDate(new Date())

            return { waktu: waktuFormatted, keterangan, status }
        }
    })

    if (formValues) {
        if (!Array.isArray(trackingList.value[nomorDO].perjalanan)) {
            trackingList.value[nomorDO].perjalanan = []
        }
        trackingList.value[nomorDO].perjalanan.push({
            waktu: formValues.waktu,
            keterangan: formValues.keterangan
        })

        trackingList.value[nomorDO].status = formValues.status

        if (trackedData.value?.nomorDO === nomorDO) {
            loadTrackedData(nomorDO)
        }

        Swal.fire({
            title: 'Berhasil',
            text: `Data perjalanan untuk ${nomorDO} berhasil ditambahkan.`,
            icon: 'success',
            showConfirmButton: false,
            timer: 1500
        })
    }
}

const formatDate = (date) => {
    const pad = (n) => String(n).padStart(2, '0')
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

const handleTrackingData = () => {
    if (!findNomorDO.value) {
        setTimeout(() => {
            Swal.fire({
                title: "Tracking Info",
                text: "Nomor delivery order harus diisi!",
                icon: "warning",
                showConfirmButton: false,
                timer: 1500
            });
        }, 250)

        return
    }

    loadTrackedData(findNomorDO.value)
}

const loadTrackedData = (nomorDO) => {
    const data = trackingList.value[nomorDO];
    if (!data) {
        setTimeout(() => {
            trackedData.value = null

            Swal.fire({
                title: "Tracking Info",
                text: "Data pengiriman tidak ditemukan.",
                icon: "warning",
                showConfirmButton: false,
                timer: 1500
            });
        }, 250)

        return
    }

    trackedData.value = {
        status: data.status,
        nomorDO: nomorDO,
        nama: data.nama,
        ekspedisi: data.ekspedisi,
        tanggal: data.tanggalKirim,
        paket: data.paket,
        total: data.total ? 'Rp' + data.total.toLocaleString('id-ID') : '-',
        timeline: (data.perjalanan ?? []).slice().sort((a, b) => new Date(b.waktu) - new Date(a.waktu))
    }
}

const resetTracking = () => {
    trackedData.value = null
    findNomorDO.value = ''
}

const handleEscapeKey = (event) => {
    if (event.key === 'Escape' && trackedData.value) {
        resetTracking()
    }
}

onMounted(() => {
    document.addEventListener('keydown', handleEscapeKey)
    setupDeliveryOrderFormValidation()
})

onUnmounted(() => {
    document.removeEventListener('keydown', handleEscapeKey)
})

</script>

<style>
.input-group {
    margin-bottom: 12px;
    position: relative;
}

.input-group label {
    display: block;
    margin-bottom: 4px;
    font-weight: 500;
    font-size: 0.9rem;
    color: var(--dark-color);
}

.required-mark {
    color: var(--danger-color);
    font-weight: bold;
}

.input-group input,
.input-group select {
    width: 100%;
    padding: 8px 10px;
    border: 1.5px solid var(--border-color);
    border-radius: 4px;
    font-size: 0.9rem;
    font-family: inherit;
    transition: all 0.3s ease;
    box-sizing: border-box;
}

.input-group input:focus,
.input-group select:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
}

.input-group input.is-invalid,
.input-group select.is-invalid {
    border-color: var(--danger-color);
    box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}

.error-message {
    display: none;
    font-size: 0.8rem;
    color: var(--danger-color);
    margin-top: 3px;
    font-weight: 500;
}

.scrollable-form {
    position: relative;
}

.do-link {
    color: var(--primary-color);
    cursor: pointer;
    text-decoration: none;
    font-weight: 700;
    transition: color 0.2s ease;
}

.do-link:hover {
    color: var(--primary-color-hover);
}
</style>