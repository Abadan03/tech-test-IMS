import type { Actions } from './$types';
import { fail } from '@sveltejs/kit';


const PRODUCTS: Record<string, { name: string; otr: number }> = {
    pd1: { name: 'Avanza 240 Juta', otr: 240000000 },
    pd2: { name: 'Corolla 300 Juta', otr: 300000000 },
    pd3: { name: 'Innova 400 Juta', otr: 400000000 }
};

// const ANGSURAN = {
//     case1: 
// }

export const actions: Actions = {
    submitEvent: async ({request}) => {
        const data = await request.formData();
        const produk = data.get('produk');
        const DP = data.get('DP');
        const JWB = data.get('JWB'); // JWB = Jangka Waktu Bayar

        if (!produk || !DP || !JWB) {
            return fail(400, { message: 'All fields are required' });
        }

        const selectedProduct = PRODUCTS[produk.toString()];
        if (!selectedProduct) {
            return fail(400, { message: 'Invalid product selected' });
        }

        // console.log(Number(DP))

        // Hitung DP dulu (KOTOR (belum bunga))
        const dpValue = (Number(DP) / 100) * selectedProduct.otr;

        // console.log(calcDP)

        // Hitung Pokok Hutang
        // Pokok Hutang = OTR - DP
        const remainingDebt = selectedProduct.otr - dpValue

        console.log(remainingDebt)

        // Hitung Angsuran
        const cvtJWB = Number(JWB);
        let installmentsPercent = 0;
		if (cvtJWB <= 12) {
			installmentsPercent = 12;
		} else if (cvtJWB <= 24) {
			installmentsPercent = 14;
		} else if (cvtJWB > 24) {
			installmentsPercent = 16.5;
		}

        // const rules = (remainingDebt + (remainingDebt * installmentsPercent)) / cvtJWB;

        // Hasil Angsuran per Bulan
        // Rules (pokok utang + (pokok utang * bunga))/jangka waktu
        const finalInstallments = (installmentsPercent / 100) * remainingDebt; 
        const totalPayment = (remainingDebt + finalInstallments) / cvtJWB;

        // console.log('hasil : ', totalPayment)

        // Generate jadwal angsuran
		const startDate = new Date();
		const jadwalAngsuran = Array.from({ length: cvtJWB }, (_, i) => {
			const dueDate = new Date(startDate);
			dueDate.setMonth(startDate.getMonth() + i + 1);
			return {
				angsuranKe: i + 1,
				nominal: Math.round(totalPayment),
				jatuhTempo: dueDate.toISOString().slice(0, 10)
			};
		});

        return {
            message: 'Form submitted successfully',
            success: true,
            result: {
                productName: selectedProduct.name,
                otr: selectedProduct.otr,
                dpPercent: Number(DP),
                dpAmount: dpValue,
                pokokUtang: remainingDebt,
                tenure: cvtJWB,
                jadwalAngsuran: jadwalAngsuran,
                bungaPercent: installmentsPercent,
                angsuranPerBulan: totalPayment
            }
        };

    }
}