import DigestFetch from "digest-fetch";
import dotenv from "dotenv";
dotenv.config();

const PUBLIC_KEY = process.env.ATLAS_PUBLIC_KEY;
const PRIVATE_KEY = process.env.ATLAS_PRIVATE_KEY;
const PROJECT_ID = process.env.ATLAS_PROJECT_ID;

const client = new DigestFetch(PUBLIC_KEY, PRIVATE_KEY);
const BASE_URL = `https://cloud.mongodb.com/api/atlas/v1.0/groups/${PROJECT_ID}/accessList`;

async function updateAtlasIP() {
    try {
        // Obter IP público atual
        const ipRes = await fetch("https://api.ipify.org?format=json");
        const { ip } = await ipRes.json();
        console.log(`🔍 IP atual detectado: ${ip}`);

        // Enviar IP para o Atlas
        const body = JSON.stringify([{ ipAddress: ip, comment: "Adicionado automaticamente via script" }]);
        const res = await client.fetch(BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body,
        });

        if (res.ok) {
            console.log("✅ IP adicionado com sucesso ao MongoDB Atlas!");
        } else {
            const errText = await res.text();
            console.error("❌ Erro ao atualizar IP:", errText);
        }
    } catch (err) {
        console.error("❌ Erro geral:", err.message);
    }
}

updateAtlasIP();
