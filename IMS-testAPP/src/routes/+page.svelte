<script lang="ts">
    import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();

    const formatRupiah = (angka: number) =>
		new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			maximumFractionDigits: 0
		}).format(angka);

</script>

<h1>Nyala Dinar Abadan - test technical IMS</h1>


<!-- Rules of condition -->
<!-- FORMS OTR, DP, dan Jangka Waktu -->
<!-- Jangka Waktu <= 12 Bulan maka bunga = 12% -->
<!-- Jangka Waktu > 12 and <= 24 Bulan maka bunga = 14% -->
<!-- Jangka Waktu > 24 Bulan maka bunga = 16,5% -->

<!-- Ada Down Payment dengan asumsi dinamis paling kecil 20% -->

<form action="?/submitEvent" method="POST" class="flex flex-col gap-4 p-8">
    <!-- Produk -->
    <label for="produk">Pilih Produk:</label>
    <select name="produk" id="produk">
        <option value="" disabled>-- Pilih Produk --</option>
        <option value="pd1">Avanza 240 Juta</option>
        <option value="pd2">Corolla 300 Juta</option>
        <option value="pd3">Innova 400 Juta</option>
    </select>

    <!-- Down Payment -->
    <label for="DP">Down Payment (min 20%):</label>
    <input type="number" name="DP" id="DP" min="20" max="100" step="0.1">

    <!-- Jangka Waktu -->
    <label for="JWB">Jangka Waktu (bulan):</label>
    <input type="number" name="JWB" id="JWB" min="1" max="60">

    <!-- Submit Button -->
    <button type="submit" class="bg-blue-500 cursor-pointer hover:bg-blue-700 text-white py-2 px-4 rounded">Hitung</button>
</form>

<!-- {#if form?.error}
		<p class="mt-4 text-red-600">{form.error}</p>
{/if} -->

<div class="mt-4 p-6">

{#if form?.success && form.result}
    <div class="mt-8 p-4 border rounded bg-gray-50">
        <h2 class="font-bold text-lg mb-2">Hasil Perhitungan - {form.result.productName}</h2>
        <p>OTR: {formatRupiah(form.result.otr)}</p>
        <p>DP ({form.result.dpPercent}%): {formatRupiah(form.result.dpAmount)}</p>
        <p>Pokok Utang: {formatRupiah(form.result.pokokUtang)}</p>
        <p>Tenor: {form.result.tenure} bulan</p>
        <p>Bunga: {form.result.bungaPercent}%</p>
        <p class="font-bold mt-2">
            Angsuran / Bulan: {formatRupiah(form.result.angsuranPerBulan)}
        </p>
    </div>

    <table class="w-full mt-4 border-collapse border text-sm">
        <thead>
            <tr class="bg-gray-100">
                <th class="border p-2 text-left">Angsuran Ke</th>
                <th class="border p-2 text-left">Angsuran per Bulan</th>
                <th class="border p-2 text-left">Tanggal Jatuh Tempo</th>
            </tr>
        </thead>
        <tbody>
            {#each form.result.jadwalAngsuran as row}
                <tr>
                    <td class="border p-2">{row.angsuranKe}</td>
                    <td class="border p-2">{formatRupiah(row.nominal)}</td>
                    <td class="border p-2">{row.jatuhTempo}</td>
                </tr>
            {/each}
        </tbody>
    </table>
{/if}
</div>
