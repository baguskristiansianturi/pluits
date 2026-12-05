import { routeHref } from '../../../config/paths.js';
import '../../../design-system/page-shell.css';
import { renderPageHeader } from '../../../design-system/page-shell.js';
import { renderIcon } from '../../../design-system/icons.js';
import './blog-page.css';
import { mountBlogTemplate, BLOG_TEMPLATE_SAMPLES } from './templates/registry.js';

const STORAGE_KEY = 'pluits:bagus-blog-drafts:v1';
const BLOG_PROFILE_KEY = 'pluits:bagus-blog-profile:v1';
const readBlogProfile = () => { try { const value = JSON.parse(localStorage.getItem(BLOG_PROFILE_KEY) || 'null'); return value && typeof value === 'object' ? value : null; } catch { return null; } };
const AUTHOR = 'Bagus Kristian Sianturi';
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const BAGUSIN_MIGRATION_KEY = 'pluits:bagusin-article-migration:v1';
const BAGUSIN_MIGRATED_ARTICLE = {
  "id": "bagusin-pantai-kuta-bali-2026-10-07",
  "title": "Pantai Kuta Bali, Tempat Terbaik untuk Melamun di Keramaian",
  "category": "Perjalanan · Bali",
  "excerpt": "Sebuah catatan tentang Kuta, kenangan pertama kali sampai di Bali pada 2011, dan bagaimana sebuah tempat yang ramai bisa menyimpan bagian dari hidup kita sendiri.",
  "publishedAt": "2026-10-07T00:00:00+07:00",
  "createdAt": "2026-10-07T00:00:00+07:00",
  "updatedAt": "2026-10-07T00:00:00+07:00",
  "coverImage": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85",
  "body": "Saya kadang berpikir, mungkin saya datang ke Pantai Kuta bukan untuk melihat pantainya lagi. Entahlah. Sudah terlalu sering.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKuta yang dulu hanya saya kenal dari jauh        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDulu, melihat tempat ini rasanya berbeda.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nJauh sebelum saya sampai di Bali, Kuta sudah lebih dulu ada di kepala saya. Saya mengenalnya dari televisi, dari koran, dari radio. Waktu itu Bali terasa seperti tempat yang begitu jauh. Sesuatu yang mungkin bagus untuk dilihat, tetapi belum tentu pernah saya datangi.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKuta salah satu nama yang paling sering terdengar.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan seperti banyak hal yang hanya kita kenal dari cerita orang lain, saya membayangkannya dengan cara saya sendiri.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSampai tahun 2011 saya benar-benar sampai di Bali.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya masih ingat rasanya ketika pertama kali melihat Kuta.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTidak ada teriakan. Tidak ada lari ke pantai. Tidak ada sesuatu yang berlebihan.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya hanya melihat.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTernyata begini tempatnya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMungkin bagi orang lain biasa saja. Tetapi bagi saya waktu itu, ada rasa kagum yang cukup dalam. Bukan semata-mata karena pantainya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nLebih karena saya sedang melihat sesuatu yang selama bertahun-tahun hanya saya kenal dari jauh.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nAda perasaan seperti ketika sesuatu yang selama ini hanya ada dalam bayangan akhirnya berdiri tepat di depan mata.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya sudah sampai.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nItu saja sebenarnya sudah cukup membuat saya kagum.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKuta masih layak dikunjungi?        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nLalu sekarang, setelah bertahun-tahun tinggal di Bali, kalau ada yang bertanya kepada saya:        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n“Kuta masih worth it dikunjungi?”        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nJawaban saya mungkin tidak akan sesederhana iya atau tidak.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKalau yang dicari adalah pantai yang sepi, air yang terasa sangat jernih, atau tempat yang jauh dari keramaian, mungkin saya tidak akan menyuruh datang ke Kuta.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKuta tetap Kuta.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nRamai. Aktivitasnya banyak. Orang datang dan pergi.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSore hari semakin ramai karena orang menunggu matahari turun.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBahkan sekarang pun, Kuta masih menjadi salah satu tempat yang paling mudah untuk memperkenalkan seseorang kepada suasana Bali. Pantainya masih terbuka untuk siapa saja, sunset masih menjadi bagian dari daya tariknya, dan ombaknya masih membuat kawasan ini dikenal sebagai tempat belajar surfing.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTetapi kalau pertanyaannya sedikit berbeda...        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n“Kalau pertama kali ke Bali, Kuta masih perlu didatangi?”        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya akan bilang, mungkin iya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBukan karena Kuta pantai terbaik        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBukan karena Kuta adalah pantai terbaik.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBahkan saya sendiri punya pantai yang lebih saya sukai.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya lebih suka Dreamland.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nAda pantai-pantai lain yang menurut saya lebih menarik kalau tujuan kita memang hanya mencari pemandangan.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTapi ada sesuatu dari Kuta yang tidak bisa digantikan begitu saja oleh pantai yang lebih indah.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKuta punya cerita yang berbeda.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBagi saya, dan mungkin bagi sebagian orang dari generasi tertentu, nama Kuta sudah dikenal bahkan sebelum kami tahu seperti apa Bali sebenarnya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKami mengenalnya dari layar televisi. Dari koran. Dari radio. Dari cerita orang.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nJadi ketika akhirnya sampai di sana, yang dilihat bukan cuma pantainya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n“Oh... ternyata ini tempat yang selama ini saya dengar.”        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan mungkin itu alasan saya masih bisa mengatakan Kuta layak dikunjungi, terutama kalau itu adalah pertama kalinya seseorang datang ke Bali.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDatang saja, tanpa terlalu banyak berharap        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDatang saja.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTidak perlu berharap terlalu banyak.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTidak perlu memaksanya menjadi pantai terindah yang pernah dilihat.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nLihat saja seperti apa Kuta sekarang.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nRasakan keramaiannya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBiarkan tempat itu berbicara dengan caranya sendiri.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKarena mungkin Kuta tidak akan memberikan perasaan yang sama kepada semua orang.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan memang tidak harus.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nYang sebenarnya saya cari        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya sendiri pernah mendapatkan perasaan yang berbeda dari tempat ini.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBukan sekali.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan mungkin justru itu masalahnya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSetelah saya mengenal Kuta, tempat ini menjadi biasa.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya datang lagi.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTidak ada apa-apa.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDatang lagi.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTetap biasa.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSampai akhirnya saya sadar, mungkin selama ini saya bukan sedang mencari sesuatu dari Kuta.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya sedang mencari sesuatu yang pernah saya rasakan di sana.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan itu dua hal yang berbeda.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBukan Kuta yang saya rindukan        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nAda seseorang yang pernah datang bersama saya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBukan seseorang yang hanya tinggal sebagai cerita lama.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nOrangnya masih ada.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nHanya saja waktu tidak pernah benar-benar mau mengembalikan kita ke keadaan yang sama.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDulu kami pernah berada di tempat ini.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan ketika saya datang lagi sendiri, mungkin tanpa sadar saya berharap tempat ini bisa mengembalikan sedikit saja perasaan yang pernah ada.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya mencoba.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTernyata tidak bisa.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nPantainya masih sama-sama ada.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKeramaiannya masih ada.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nLangit masih berubah ketika sore datang.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTetapi perasaan itu tidak ikut kembali.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMungkin karena yang saya rindukan bukan Kuta. Saya merindukan bagaimana rasanya berada di Kuta bersamanya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTempat dan manusia        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan baru setelah itu saya mengerti sesuatu yang sebelumnya tidak pernah saya pikirkan.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMungkin memang bukan tempat yang membuat sebuah tempat menjadi istimewa.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMungkin manusialah yang membuatnya demikian.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSebab ada tempat yang secara objektif biasa saja, tetapi ketika mengingatnya kita bisa merasakan sesuatu yang begitu dalam.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan ada tempat yang menurut banyak orang luar biasa, tetapi ketika kita datang, rasanya tidak ada apa-apa.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKarena tempat hanya menyediakan ruang. Kita yang mengisinya dengan kehidupan.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDengan orang. Dengan percakapan. Dengan kebahagiaan. Dengan sesuatu yang pada saat itu mungkin kita anggap biasa saja.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSampai suatu hari kita kehilangan keadaan itu.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBaru kemudian kita sadar...        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nternyata waktu itu sangat berarti.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMelihat orang lain datang untuk pertama kali        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya pernah melihat sekelompok orang yang baru masuk ke area pantai.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya tidak mengenal mereka.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTetapi saya sempat memperhatikan mereka.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan saya tahu perasaan itu.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMereka sedang melihat sesuatu untuk pertama kalinya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nAda rasa kagum yang tidak perlu diteriakkan.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya pernah berada di posisi itu.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya pernah menjadi orang yang datang ke Kuta dan berpikir bahwa akhirnya saya benar-benar sampai di tempat yang selama ini hanya saya lihat dari jauh.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan mungkin mereka juga sedang memulai sesuatu.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMungkin suatu hari Kuta hanya menjadi satu tempat yang pernah mereka datangi.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMungkin juga tidak.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMungkin bertahun-tahun lagi, salah satu dari mereka akan kembali dan menemukan bahwa tempat ini ternyata menyimpan sesuatu yang jauh lebih besar daripada pantai.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKarena kita tidak pernah tahu kenangan mana yang sedang kita buat ketika sedang menjalaninya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKita baru mengetahuinya ketika semuanya sudah lewat.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMengapa saya melamun di Kuta        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan mungkin itu yang membuat saya sekarang lebih sering melamun ketika berada di Kuta.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBukan karena saya tidak punya apa-apa untuk dilakukan.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBukan juga karena Kuta begitu indah sampai saya tidak bisa berpaling.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSaya hanya sedang mengingat.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTentang pertama kali sampai di Bali.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTentang rasa kagum yang dulu pernah saya punya.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTentang seseorang yang pernah membuat tempat ini terasa berbeda.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan tentang diri saya sendiri yang ternyata sudah berjalan cukup jauh dari orang yang pertama kali berdiri di pantai ini pada 2011.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDulu saya datang untuk melihat Kuta        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nMungkin itu sebabnya saya tidak pernah benar-benar bisa mengatakan Kuta itu bagus atau tidak bagus.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nKarena bagi saya, pertanyaannya sudah berubah.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDulu saya datang untuk melihat Kuta.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSekarang saya datang dan justru melihat kembali sebagian dari hidup saya sendiri.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDulu saya datang untuk melihat Kuta. Sekarang saya datang dan justru melihat kembali sebagian dari hidup saya sendiri.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nDan mungkin...        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nitu yang membuat sebuah tempat menjadi berharga.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nBukan karena tempat tersebut selalu indah.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nTetapi karena pernah ada bagian dari hidup kita yang tertinggal di sana.        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nEnd note        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();nSebuah tempat bisa menjadi berharga bukan karena selalu indah, tetapi karena pernah ada bagian dari hidup kita yang tertinggal di sana."
};
const readDrafts = () => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const articles = Array.isArray(value) ? value : [];
    if (localStorage.getItem(BAGUSIN_MIGRATION_KEY) === '1') return articles;
    const migrated = articles.some(article => article.id === BAGUSIN_MIGRATED_ARTICLE.id)
      ? articles
      : [...articles, BAGUSIN_MIGRATED_ARTICLE];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    localStorage.setItem(BAGUSIN_MIGRATION_KEY, '1');
    return migrated;
  } catch {
    return [BAGUSIN_MIGRATED_ARTICLE];
  }
};
const formatDate = (value) => new Intl.DateTimeFormat('id-ID', { dateStyle:'long', timeStyle:'short', timeZone:'Asia/Makassar' }).format(new Date(value)) + ' WITA';
const makeId = () => 'blog-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2,8);
const renderSafeArticleBody = (value) => {
  const raw = String(value || '');
  if (!/<        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();/?(p|h[1-6]|strong|b|em|i|u|blockquote|ul|ol|li|table|thead|tbody|tr|th|td|a|img|br)        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();b/i.test(raw)) {
    return raw.split(/        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();s*        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n/).map(part => '<p>' + escapeHtml(part).replace(/        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n/g,'<br>') + '</p>').join('');
  }
  const parsed = new DOMParser().parseFromString(raw, 'text/html');
  const allowed = new Set(['P','H2','H3','H4','STRONG','B','EM','I','U','BLOCKQUOTE','UL','OL','LI','TABLE','THEAD','TBODY','TR','TH','TD','A','IMG','BR']);
  const clean = node => {
    [...node.childNodes].forEach(child => {
      if (child.nodeType === 1) {
        if (!allowed.has(child.tagName)) { child.replaceWith(document.createTextNode(child.textContent || '')); return; }
        [...child.attributes].forEach(attr => {
          const name=attr.name.toLowerCase(), val=attr.value.trim();
          const safeUrl=/^(https?:|mailto:|data:image        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();/(png|jpeg|webp);base64,)/i.test(val);
          if ((child.tagName==='A' && name==='href' && safeUrl) || (child.tagName==='IMG' && ['src','alt'].includes(name) && (name==='alt'||safeUrl)) || (['TD','TH'].includes(child.tagName)&&['colspan','rowspan'].includes(name))) return;
          child.removeAttribute(attr.name);
        });
        clean(child);
      } else if (child.nodeType !== 3) child.remove();
    });
  };
  clean(parsed.body);
  return parsed.body.innerHTML;
};

// Legacy vocabulary retained for compatibility; the UI only shows categories entered on user articles.
const BLOG_CATEGORIES = ['Cerita','Perjalanan','Keluarga','Pemikiran','Informasi'];
const BLOG_TEMPLATE = 'WIX_PERSONAL_NATURAL';
const templateIdFor = (profile) => profile?.template || BLOG_TEMPLATE;

function openBlogTemplateLibrary(root, { onChoose, selected = BLOG_TEMPLATE } = {}) {
  const existing = root.querySelector('[data-blog-template-library]');
  if (existing) existing.remove();
  const overlay = document.createElement('div');
  overlay.className = 'sm-blog-template-overlay';
  overlay.dataset.blogTemplateLibrary = 'true';
  overlay.innerHTML = '<section class="sm-blog-template-dialog" role="dialog" aria-modal="true" aria-label="Pustaka template Blog">'
    + '<header><div><span class="sm-blog-eyebrow">PUSTAKA TEMPLATE</span><h2>Pilih tampilan Blog</h2><p>Kenali tampilan blog sebelum menggunakannya.</p></div><button type="button" data-template-close aria-label="Tutup">×</button></header>'
    + '<div class="sm-blog-template-option"><div><strong>Personal Natural</strong><span>Tampilan blog personal yang hangat dan editorial</span></div><button type="button" data-template-preview>Preview</button></div>'
    + '<div class="sm-blog-template-preview" data-template-preview-stage hidden>'
    + '<div class="sm-blog-template-preview-toolbar"><button type="button" data-template-back aria-label="Kembali ke pustaka">‹</button><strong>Preview</strong><span></span></div>'
    + '<div class="sm-blog-phone-wrap"><div class="sm-blog-phone" aria-label="Preview blog dalam iPhone">'
    + '<div class="sm-blog-phone-status"><span>9:41</span><span class="sm-blog-phone-status-icons"><i></i><i></i><b></b></span></div>'
    + '<div class="sm-blog-phone-screen" data-phone-scroll><div class="sm-blog-phone-content" data-template-preview-content></div></div>'
    + '<div class="sm-blog-phone-home"><span></span></div></div></div>'
    + '<div class="sm-blog-template-use"><button type="button" data-template-use>Gunakan template ini</button></div></div></section>';
  root.append(overlay);
  const stage = overlay.querySelector('[data-template-preview-stage]');
  const previewContent = stage.querySelector('[data-template-preview-content]');
  let unmountPreview = null;
  const close = () => { if (typeof unmountPreview === 'function') unmountPreview(); overlay.remove(); };
  overlay.addEventListener('click', event => {
    if (event.target === overlay || event.target.closest('[data-template-close]')) { close(); return; }
    if (event.target.closest('[data-template-preview]')) {
      overlay.classList.add('is-template-preview');
      overlay.querySelector('header').hidden = true;
      overlay.querySelector('.sm-blog-template-option').hidden = true;
      stage.hidden = false;
      unmountPreview = mountBlogTemplate({
        root: previewContent,
        templateId: 'WIX_PERSONAL_NATURAL',
        blogProfile: { id:'template-preview', name:'Cerita di Sela Hari', username:'ceritadisela', description:'Kumpulan cerita kecil, perjalanan, keluarga, dan hal-hal yang ingin dikenang.', template:'WIX_PERSONAL_NATURAL', identityDisplay:'logo-name' },
        published: BLOG_TEMPLATE_SAMPLES,
        author: 'Nama Penulis',
        escapeHtml,
        formatDate,
        routeHref
      });
      return;
    }
    if (event.target.closest('[data-template-back]')) {
      if (typeof unmountPreview === 'function') unmountPreview();
      unmountPreview = null;
      stage.hidden = true;
      overlay.classList.remove('is-template-preview');
      overlay.querySelector('header').hidden = false;
      overlay.querySelector('.sm-blog-template-option').hidden = false;
      return;
    }
    if (event.target.closest('[data-template-use]')) {
      onChoose?.('WIX_PERSONAL_NATURAL');
      close();
    }
  });
}

const compressBlogImage = (file) => new Promise((resolve, reject) => {
  if (!file || !file.type?.startsWith('image/')) { reject(new Error('Pilih file gambar yang valid.')); return; }
  const reader = new FileReader();
  reader.onerror = () => reject(new Error('Gambar tidak dapat dibaca.'));
  reader.onload = () => {
    const image = new Image();
    image.onerror = () => reject(new Error('Format gambar tidak dapat dibuka.'));
    image.onload = () => {
      const maxSide = 1440;
      const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext('2d');
      if (!context) { reject(new Error('Perangkat tidak dapat memproses gambar.')); return; }
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/webp', 0.76));
    };
    image.src = String(reader.result);
  };
  reader.readAsDataURL(file);
});

export function mountBlogPage({ root, user = null } = {}) {
  if (!root) return () => {};
  let blogProfile = readBlogProfile();
  const routeQuery = new URLSearchParams(window.location.search);
  const isEditorRoute = /        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();/blog        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();/editor        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();/?$/.test(window.location.pathname);
  const requestedArticleId = isEditorRoute ? null : routeQuery.get('article');
  if (requestedArticleId) {
    const article = readDrafts().find(item => String(item?.id || '') === requestedArticleId && item.publishedAt && !item.privateAt && !item.deletedAt && !item.scheduledAt);
    if (!article) {
      root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-article-page"><main class="pl-page-main sm-blog-article-main"><a class="sm-blog-article-back" href="' + routeHref('blog') + '?preview=1">← Kembali ke Blog</a><section class="sm-blog-article-not-found"><h1>Artikel tidak ditemukan</h1><p>Artikel ini mungkin sudah tidak dipublikasikan atau tautannya sudah tidak berlaku.</p><a href="' + routeHref('profile') + '">Kembali ke profil</a></section></main></div>';
      return () => {};
    }
    const profile = blogProfile || { name: AUTHOR, username: 'baguskristian' };
    const articleAuthor = escapeHtml(profile.name || AUTHOR);
    const articleUsername = escapeHtml(profile.username || 'baguskristian');
    const paragraphs = renderSafeArticleBody(article.body || article.content || article.excerpt || '');
    const publishedDate = article.publishedAt ? formatDate(article.publishedAt) : '';
    const cover = article.coverImage ? '<img class="sm-blog-article-cover" src="' + escapeHtml(article.coverImage) + '" alt="' + escapeHtml(article.title || 'Sampul artikel') + '">' : '';
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-article-page">'
      + renderPageHeader({ brandHref: routeHref('home'), label: 'PLUITS · Artikel', rightContent: '<a class="sm-blog-article-account-link" href="' + routeHref('blog') + '?preview=1">Blog @' + articleUsername + '</a>', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-article-main"><a class="sm-blog-article-back" href="' + routeHref('blog') + '?preview=1">← Semua artikel Blog</a>'
      + '<article class="sm-blog-article"><header class="sm-blog-article-heading"><span class="sm-blog-article-category">' + escapeHtml(article.category || 'BLOG') + '</span><h1>' + escapeHtml(article.title || 'Artikel Blog') + '</h1><p class="sm-blog-article-excerpt">' + escapeHtml(article.excerpt || '') + '</p><div class="sm-blog-article-byline"><span class="sm-blog-article-avatar">' + articleAuthor.slice(0,1) + '</span><span><strong>' + articleAuthor + '</strong><small>@' + articleUsername + (publishedDate ? ' · ' + escapeHtml(publishedDate) : '') + '</small></span></div></header>'
      + cover + '<div class="sm-blog-article-content">' + paragraphs + '</div>'
      + '<footer class="sm-blog-article-footer"><a href="' + routeHref('blog') + '?preview=1">Kunjungi Blog ' + articleAuthor + ' →</a><a href="' + routeHref('profile') + '?tab=blog">Lihat profil penulis</a></footer></article></main></div>';
    const shareButton = root.querySelector('[data-blog-article-share]');
    shareButton?.addEventListener('click', () => {
      const shareData = { title: article.title || 'Artikel PLUITS', text: article.excerpt || '', url: window.location.href };
      if (navigator.share) navigator.share(shareData).catch(() => {});
      else if (navigator.clipboard?.writeText) navigator.clipboard.writeText(window.location.href).catch(() => {});
    });
    return () => {};
  }
  if (blogProfile && routeQuery.get('preview') === '1') {
    const renderPublicBlog = () => {
      const currentProfile = readBlogProfile() || blogProfile;
      const published = readDrafts().filter(article => Boolean(article.publishedAt) && !article.privateAt && !article.deletedAt && !article.scheduledAt).sort((a,b)=>String(b.publishedAt).localeCompare(String(a.publishedAt)));
      return mountBlogTemplate({ root, templateId: templateIdFor(currentProfile), blogProfile: currentProfile, published, author: AUTHOR, escapeHtml, formatDate, routeHref });
    };
    let unmountPublicBlog = renderPublicBlog();
    const refreshPublicBlog = event => {
      if (event.key !== null && event.key !== STORAGE_KEY && event.key !== BLOG_PROFILE_KEY) return;
      unmountPublicBlog?.();
      blogProfile = readBlogProfile() || blogProfile;
      unmountPublicBlog = renderPublicBlog();
    };
    window.addEventListener('storage', refreshPublicBlog);
    return () => { window.removeEventListener('storage', refreshPublicBlog); unmountPublicBlog?.(); };
  }
  if (!blogProfile) {
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-setup-page">'
      + renderPageHeader({ brandHref: routeHref('dashboard'), label: 'PLUITS — Create Blog', rightContent: '', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-main"><a class="sm-blog-back" href="' + routeHref('dashboard') + '">' + renderIcon('arrow') + '<span>Kembali ke Create</span></a>'
      + '<section class="sm-blog-hero"><span class="sm-blog-eyebrow">CREATE · IDENTITAS BLOG</span><h1>Buat Blog Anda</h1><p>Sebelum menulis artikel, siapkan nama dan identitas Blog yang akan menjadi bagian dari profil PLUITS Anda.</p></section>'
      + '<section class="sm-blog-setup-card"><form data-blog-setup-form class="sm-blog-editor-form">'
      + '<input type="hidden" name="template" value="WIX_PERSONAL_NATURAL">'
      + '<div class="sm-blog-template-selected"><div><strong>Template yang dipilih</strong><span data-selected-template-name>Personal Natural</span></div><button type="button" data-open-template-library>Lihat &amp; pilih template</button></div>'
      + '<label>Nama pengguna Blog<div class="sm-blog-username-field"><span>@</span><input name="blogUsername" maxlength="30" minlength="3" pattern="[a-zA-Z0-9._]+" required placeholder="namablog"></div><small>Pratinjau website akan tersedia setelah Blog dibuat.</small></label>'
      + '<label>Nama Blog<input name="blogName" maxlength="70" required placeholder="Contoh: Catatan Bagus"></label>'
      + '<label>Deskripsi Blog<textarea name="description" rows="3" maxlength="240" placeholder="Ceritakan tema dan hal yang akan dibagikan melalui Blog ini."></textarea></label>'
      + '<p class="sm-blog-editor-status" data-blog-setup-status>Blog ini terhubung ke profil PLUITS Bagus Kristian Sianturi. Pengaturan disimpan di browser ini untuk tahap awal.</p>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Buat Blog</button></div></form></section></main></div>'
      + '</div>';
    root.querySelector('[data-open-template-library]')?.addEventListener('click',()=>openBlogTemplateLibrary(root,{onChoose:id=>{const input=root.querySelector('[name="template"]');if(input)input.value=id;const label=root.querySelector('[data-selected-template-name]');if(label)label.textContent=id==='WIX_PERSONAL_NATURAL'?'Personal Natural':'Template Blog';}}));
    root.querySelector('[data-blog-setup-form]')?.addEventListener('submit', (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = new FormData(form);
      const name = String(data.get('blogName') || '').trim();
      const username = String(data.get('blogUsername') || '').trim().toLowerCase();
      if (!name || !/^[a-z0-9._]{3,30}$/.test(username)) { form.reportValidity(); return; }
      const now = new Date().toISOString();
      const profile = { id: makeId(), ownerId: 'pluits-first-user-bagus', name, username, description: String(data.get('description') || '').trim(), template: String(data.get('template') || BLOG_TEMPLATE), createdAt: now, updatedAt: now };
      try { localStorage.setItem(BLOG_PROFILE_KEY, JSON.stringify(profile)); }
      catch { const status = root.querySelector('[data-blog-setup-status]'); if (status) status.textContent = 'Penyimpanan browser tidak tersedia. Periksa ruang penyimpanan perangkat lalu coba lagi.'; return; }
      mountBlogPage({ root, user });
    });
    return () => {};
  }
  let drafts = readDrafts();
  // Artikel di folder Dihapus akan dihapus permanen setelah 30 hari.
  const BLOG_TRASH_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;
  const purgeExpiredBlogTrash = () => {
    const now = Date.now();
    const before = drafts.length;
    drafts = drafts.filter(article => {
      if (!article.deletedAt) return true;
      const deletedAt = new Date(article.deletedAt).getTime();
      return !Number.isFinite(deletedAt) || now - deletedAt < BLOG_TRASH_RETENTION_MS;
    });
    if (drafts.length !== before) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); } catch {} }
  };
  purgeExpiredBlogTrash();
  let editingId = null;
  let activeTab = 'published';
  let query = '';
  const navigateToBlogEditor = (articleId = null) => {
    const href = routeHref('blogEditor') + (articleId ? '?article=' + encodeURIComponent(articleId) : '');
    window.history.pushState({}, '', href);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  const navigateToBlogDashboard = () => {
    window.history.pushState({}, '', routeHref('blog'));
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const saveDrafts = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); return true; }
    catch { return false; }
  };
  const renderBlogSettings = () => {
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-settings-screen">'
      + renderPageHeader({ brandHref: routeHref('social'), label: 'PLUITS — Pengaturan Blog', rightContent: '', className: 'sm-blog-header' })
      + '<main class="pl-page-main sm-blog-main"><button type="button" class="sm-blog-back" data-back-blog-workspace>' + renderIcon('arrow') + '<span>Kembali ke Blog</span></button>'
      + '<section class="sm-blog-hero"><span class="sm-blog-eyebrow">PENGATURAN BLOG</span><h1>Pengaturan Blog</h1><p>Atur identitas, tampilan, dan blok yang membentuk halaman Blog Anda.</p></section>'
      + '<section class="sm-blog-settings-panel sm-blog-settings-panel--page"><form class="sm-blog-editor-form sm-blog-settings-form" data-blog-settings-form>'
      + '<div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">IDENTITAS BLOG</span><h2>Identitas dan tampilan Blog</h2></div></div>'
      + '<label>Nama Blog<input name="blogName" maxlength="70" required value="'+escapeHtml(blogProfile.name||'')+'"></label>'
      + '<label>Nama pengguna Blog<div class="sm-blog-username-field"><span>@</span><input name="blogUsername" maxlength="30" minlength="3" pattern="[a-zA-Z0-9._]+" required value="'+escapeHtml(blogProfile.username||'')+'"></div><small>Gunakan 3–30 karakter: huruf, angka, titik, atau garis bawah.</small></label>'
      + '<label>Deskripsi Blog<textarea name="description" rows="3" maxlength="240">'+escapeHtml(blogProfile.description||'')+'</textarea></label>'
      + '<fieldset class="sm-blog-settings-fieldset"><legend>Identitas di bagian atas Blog</legend><div class="sm-blog-identity-options">'
      + '<label><input type="radio" name="identityDisplay" value="logo-name" '+((blogProfile.identityDisplay||'logo-name')==='logo-name'?'checked':'')+'> Logo dan nama</label>'
      + '<label><input type="radio" name="identityDisplay" value="logo" '+(blogProfile.identityDisplay==='logo'?'checked':'')+'> Logo saja</label>'
      + '<label><input type="radio" name="identityDisplay" value="name" '+(blogProfile.identityDisplay==='name'?'checked':'')+'> Nama saja</label></div>'
      + '<label>Logo Blog<input type="file" name="blogLogoFile" accept="image/*"><small>Unggah logo dari perangkat.</small></label>'
      + '<div class="sm-blog-settings-image-preview" data-blog-logo-preview>'+(blogProfile.logoImage?'<img src="'+blogProfile.logoImage+'" alt="Logo Blog">':'<span>Pratinjau logo</span>')+'</div>'
      + '<label>Gambar Hero<input type="file" name="blogHeroFile" accept="image/*"><small>Gambar utama di bagian atas halaman Blog.</small></label>'
      + '<div class="sm-blog-settings-image-preview sm-blog-settings-image-preview--hero" data-blog-hero-preview>'+(blogProfile.heroImage?'<img src="'+blogProfile.heroImage+'" alt="Gambar Hero Blog">':'<span>Pratinjau gambar Hero</span>')+'</div></fieldset>'
      + '<fieldset class="sm-blog-settings-fieldset sm-blog-block-settings"><legend>Pengaturan Blok</legend><div class="sm-blog-template-setting"><div><strong>Template Blog</strong><small>Pilih desain dan tinjau tampilan lengkap sebelum menerapkannya.</small></div><button type="button" class="sm-blog-settings-template-button" data-open-template-library>Jelajahi Pustaka Template</button></div></fieldset>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan pengaturan</button><a class="sm-blog-export" href="'+routeHref('blog')+'?preview=1">'+renderIcon('eye')+' Pratinjau Blog</a></div>'
      + '<p class="sm-blog-editor-status" data-blog-settings-status role="status">Logo, Hero, dan identitas akan diterapkan pada pratinjau setelah disimpan.</p></form></section></main></div>';
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const renderCards = () => {
    const statusOf = article => article.deletedAt ? 'deleted' : article.privateAt ? 'private' : article.scheduledAt && !article.publishedAt ? 'scheduled' : article.publishedAt ? 'published' : 'draft';
    const filtered = drafts.filter(article => {
      const haystack = (article.title + ' ' + article.excerpt + ' ' + article.category).toLocaleLowerCase('id-ID');
      return statusOf(article) === activeTab && haystack.includes(query.toLocaleLowerCase('id-ID'));
    }).sort((a,b)=>String(b.updatedAt||b.createdAt).localeCompare(String(a.updatedAt||a.createdAt)));
    const labels = {published:'Dipublikasikan',draft:'Draf',scheduled:'Terjadwal',private:'Privat',deleted:'Dihapus'};
    const card = article => {
      const status = statusOf(article);
      const trashDaysLeft = status === 'deleted' ? Math.max(0, 30 - Math.floor((Date.now() - new Date(article.deletedAt).getTime()) / 86400000)) : null;
      const publishedMeta = article.publishedAt ? 'Dipublikasikan: ' + formatDate(article.publishedAt) : 'Belum dipublikasikan';
      const editedMeta = 'Terakhir diedit: ' + formatDate(article.updatedAt || article.createdAt);
      const editCount = Number.isFinite(Number(article.editCount)) ? Number(article.editCount) : 0;
      const actions = status === 'deleted'
        ? '<button type="button" class="sm-blog-edit-action" data-restore-article="' + escapeHtml(article.id) + '">Pulihkan</button><button type="button" class="sm-blog-edit-action" data-delete-forever="' + escapeHtml(article.id) + '">Hapus permanen</button>'
        : '<button type="button" class="sm-blog-edit-action" data-edit-draft="' + escapeHtml(article.id) + '">Edit artikel</button><div class="sm-blog-card-menu"><button type="button" class="sm-blog-card-menu-trigger" data-article-menu aria-label="Menu artikel" aria-expanded="false">⋯</button><div class="sm-blog-card-menu-popover" data-article-menu-popover hidden>'  + (status === 'scheduled' ? '<button type="button" data-publish-now="' + escapeHtml(article.id) + '">Terbitkan sekarang</button>' : '') + (status !== 'draft' ? '<button type="button" data-make-draft="' + escapeHtml(article.id) + '">Simpan sebagai draf</button>' : '') + (status !== 'private' ? '<button type="button" data-make-private="' + escapeHtml(article.id) + '">Jadikan privat</button>' : '<button type="button" data-make-public="' + escapeHtml(article.id) + '">Publikasikan kembali</button>') + '<button type="button" data-trash-article="' + escapeHtml(article.id) + '" class="is-danger">Hapus artikel</button></div></div>';
      return '<article class="sm-blog-card sm-blog-card--' + status + ' sm-blog-card--template-' + templateIdFor(blogProfile).toLowerCase() + '">' + (article.coverImage ? '<div class="sm-blog-card-art sm-blog-card-art--uploaded"><img src="' + article.coverImage + '" alt="' + escapeHtml(article.title) + '"></div>' : '<div class="sm-blog-card-art sm-blog-card-art--journal"><span>' + escapeHtml(article.category || 'Blog') + '</span></div>') + '<div class="sm-blog-card-copy"><div class="sm-blog-card-meta"><span>' + escapeHtml(article.category || 'Tanpa subkategori') + '</span><span>' + labels[status] + '</span></div><h2>' + escapeHtml(article.title || 'Tulisan tanpa judul') + '</h2><p>' + escapeHtml(article.excerpt || 'Belum ada ringkasan.') + '</p><div class="sm-blog-card-details"><span>' + escapeHtml(publishedMeta) + '</span><span>' + escapeHtml(editedMeta) + '</span><span>Diedit ' + editCount + ' kali</span>' + (status === 'scheduled' ? '<span>Jadwal terbit: ' + escapeHtml(formatDate(article.scheduledAt)) + '</span>' : '') + (status === 'deleted' ? '<span>Dihapus: ' + escapeHtml(formatDate(article.deletedAt)) + ' · ' + trashDaysLeft + ' hari tersisa</span>' : '') + '</div><div class="sm-blog-card-byline"><span>' + escapeHtml(AUTHOR) + '</span></div><div class="sm-blog-card-actions">' + actions + '</div></div></article>';
    };
    const list = root.querySelector('[data-sm-blog-article-list]');
    if (list) list.innerHTML = (activeTab === 'deleted' ? '<div class="sm-blog-trash-notice" role="note">' + renderIcon('info') + '<p>Artikel di folder Dihapus disimpan selama <strong>30 hari</strong> sejak tanggal dihapus. Setelah itu, artikel akan dihapus permanen secara otomatis dan tidak dapat dipulihkan. Anda masih bisa memulihkannya sebelum batas waktu tersebut.</p></div>' : '') + (filtered.length ? filtered.map(card).join('') : '<div class="sm-blog-empty" role="status"><strong>' + (activeTab === 'published' ? 'Belum ada artikel yang dipublikasikan.' : activeTab === 'draft' ? 'Belum ada draf.' : activeTab === 'scheduled' ? 'Belum ada artikel terjadwal.' : activeTab === 'private' ? 'Belum ada artikel privat.' : 'Tempat sampah masih kosong.') + '</strong><p>' + (activeTab === 'published' ? 'Artikel yang diterbitkan akan tampil di sini.' : activeTab === 'draft' ? 'Tulisan yang disimpan sebagai draf akan tampil di sini.' : activeTab === 'scheduled' ? 'Artikel dengan waktu terbit mendatang akan tampil di sini.' : activeTab === 'private' ? 'Artikel privat hanya terlihat di dashboard pemilik.' : 'Artikel yang Anda hapus akan muncul di sini selama 30 hari. Setelah itu, artikel terhapus permanen secara otomatis.') + '</p></div>');
    root.querySelectorAll('[data-blog-status-tab]').forEach(button => {
      const selected = button.dataset.blogStatusTab === activeTab;
      button.classList.toggle('is-active',selected);
      button.setAttribute('aria-selected',String(selected));
    });
    const heading = root.querySelector('[data-blog-list-title]');
    if (heading) heading.textContent = ({published:'Artikel dipublikasikan',draft:'Draf',scheduled:'Artikel terjadwal',private:'Artikel privat',deleted:'Artikel dihapus'})[activeTab];
    const count = root.querySelector('[data-sm-blog-count]');
    if (count) count.textContent = filtered.length + (activeTab === 'published' ? ' artikel' : ' tulisan');
  };

  const renderEditor = (article = null) => {
    editingId = article?.id || null;
    const item = article || { title:'', category:'', excerpt:'', body:'', metaDescription:'', slug:'', location:'', editorMode:'visual' };
    root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-editor-screen">'
      + '<main class="pl-page-main sm-blog-main sm-blog-editor-screen-main"><div class="sm-blog-editor-topbar"><button type="button" class="sm-blog-back" data-close-editor><span aria-hidden="true">←</span><span>Kembali ke dashboard Blog</span></button></div><div class="sm-blog-editor-screen-content" data-sm-blog-editor></div></main></div>';
    const editor = root.querySelector('[data-sm-blog-editor]');
    if (!editor) return;
    const categories = [...new Set(drafts.map(entry => String(entry.category || '').trim()).filter(Boolean))];
    const categoryOptions = [...new Set([...categories, String(item.category || '').trim()].filter(Boolean))];
    const initialBody = String(item.body || '');
    const initialIsHtml = /<        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();/?(p|h[1-6]|strong|b|em|i|blockquote|ul|ol|li|table|a|img|br)        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();b/i.test(initialBody);
    const initialVisual = initialIsHtml ? initialBody : initialBody.split(/        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();s*        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n/).map(part => '<p>' + escapeHtml(part).replace(/        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n/g,'<br>') + '</p>').join('');
    editor.hidden = false;
    editor.innerHTML = '<form class="sm-blog-editor-form sm-blog-composer" data-blog-editor-form>'
      + '<div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">BLOG STUDIO · RUANG TULIS BAGUS</span><h2>' + (article ? 'Edit artikel' : 'Artikel baru') + '</h2><p>Ruang menulis yang nyaman di semua perangkat.</p></div><button type="button" class="sm-blog-editor-close" data-close-editor aria-label="Tutup editor">×</button></div>'
      + '<label class="sm-blog-field">Judul<input name="title" maxlength="140" required value="' + escapeHtml(item.title) + '" placeholder="Tulis judul artikel Anda"></label>'
      + '<section class="sm-blog-writing-surface" aria-label="Editor artikel"><div class="sm-blog-format-toolbar" role="toolbar" aria-label="Format tulisan">'
      + '<label class="sm-blog-mode-select-label"><span class="sr-only">Mode penulisan</span><select name="editorMode" data-editor-mode aria-label="Mode penulisan"><option value="visual" ' + (item.editorMode !== 'html' ? 'selected' : '') + '>Tulisan biasa</option><option value="html" ' + (item.editorMode === 'html' ? 'selected' : '') + '>HTML</option></select></label><span class="sm-blog-toolbar-divider"></span>'
      + '<button type="button" data-format="bold" aria-label="Tebal"><strong>B</strong></button><button type="button" data-format="italic" aria-label="Miring"><em>I</em></button><button type="button" data-format="underline" aria-label="Garis bawah"><u>U</u></button><span class="sm-blog-toolbar-divider"></span>'
      + '<button type="button" data-format="h2" aria-label="Judul bagian">H</button><button type="button" data-format="blockquote" aria-label="Petikan">❞</button><button type="button" data-format="ul" aria-label="Daftar">☷</button><button type="button" data-format="table" aria-label="Tabel">▦</button><button type="button" data-format="link" aria-label="Tautan">↗</button><button type="button" data-format="image" aria-label="Sisipkan gambar" title="Sisipkan gambar">' + renderIcon('image') + '</button>'
      + '<input type="file" accept="image/*" data-inline-image hidden></div>'
      + '<div class="sm-blog-visual-editor" data-visual-editor contenteditable="true" role="textbox" aria-multiline="true" aria-label="Isi artikel" ' + (item.editorMode === 'html' ? 'hidden' : '') + '>' + initialVisual + '</div>'
      + '<textarea class="sm-blog-html-editor" data-html-editor aria-label="Kode HTML artikel" spellcheck="false" ' + (item.editorMode !== 'html' ? 'hidden' : '') + '>' + escapeHtml(initialIsHtml ? initialBody : initialVisual) + '</textarea>'
      + '<textarea name="body" data-blog-body-value hidden required>' + escapeHtml(initialBody || initialVisual) + '</textarea>'
      + '<div class="sm-blog-editor-meter"><span data-word-count>0 / 1.000 kata</span><span data-word-limit-note>Maksimal 1.000 kata</span></div></section>'
      + '<section class="sm-blog-editor-details"><h3>Detail artikel</h3>'
      + '<label class="sm-blog-field">Meta deskripsi<textarea name="metaDescription" rows="3" maxlength="160" placeholder="Ringkasan untuk hasil pencarian (maksimal 160 karakter)">' + escapeHtml(item.metaDescription || item.excerpt || '') + '</textarea><small>Disarankan singkat dan jelas, maksimal 160 karakter.</small></label>'
      + '<label class="sm-blog-field">URL artikel (slug)<div class="sm-blog-url-input"><span>Bagian alamat artikel</span><input name="slug" maxlength="100" value="' + escapeHtml(item.slug || String(item.title || '').toLowerCase().normalize('NFD').replace(/[        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();u0300-        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')) + '" placeholder="judul-artikel"></div></label>'
      + '<div class="sm-blog-detail-grid"><label class="sm-blog-field">Kategori<select name="category"><option value="">Pilih kategori</option>' + categoryOptions.map(value => '<option value="' + escapeHtml(value) + '" ' + (value === item.category ? 'selected' : '') + '>' + escapeHtml(value) + '</option>').join('') + '<option value="__new__">＋ Buat kategori baru</option></select></label><label class="sm-blog-field" data-new-category-wrap hidden>Kategori baru<input name="newCategory" maxlength="40" placeholder="Nama kategori baru"></label></div>'
      + '<label class="sm-blog-field">Lokasi<input name="location" maxlength="100" value="' + escapeHtml(item.location || '') + '" placeholder="Contoh: Ubud, Bali"></label>'
      + '<fieldset class="sm-blog-publish-options"><legend>Waktu publikasi</legend><div class="sm-blog-publish-choice"><label class="' + (!item.scheduledAt ? 'is-active' : '') + '"><input type="radio" name="publishMode" value="now" ' + (!item.scheduledAt ? 'checked' : '') + '> <span class="sm-blog-choice-dot"></span> Langsung</label><label class="' + (item.scheduledAt ? 'is-active' : '') + '"><input type="radio" name="publishMode" value="schedule" ' + (item.scheduledAt ? 'checked' : '') + '> <span class="sm-blog-choice-dot"></span> Terjadwal</label></div><label class="sm-blog-schedule-field" data-schedule-field ' + (!item.scheduledAt ? 'hidden' : '') + '>Tanggal dan waktu<input type="datetime-local" name="scheduledAt" value="' + (item.scheduledAt ? escapeHtml(new Date(item.scheduledAt).toISOString().slice(0,16)) : '') + '"></label></fieldset>'
      + '<div class="sm-blog-cover-control"><span>Gambar sampul</span><button type="button" data-cover-trigger aria-label="Tambah gambar sampul" title="Tambah gambar sampul">' + renderIcon('image') + '</button><input type="file" name="coverImageFile" accept="image/*" hidden></div><small class="sm-blog-cover-guidance">Rekomendasi untuk beranda: 16:9 · 1200 × 675 px.</small>'
      + '<label class="sm-blog-feed-option"><input type="checkbox" name="publishToFeed" ' + (item.publishToFeed ? 'checked' : '') + '> <span><strong>Pengaturan tambahan</strong><small>Otomatis unggah ke beranda setelah artikel dipublikasikan.</small></span></label>'
      + '<div class="sm-blog-cover-preview" data-blog-cover-preview>' + (item.coverImage ? '<img src="' + item.coverImage + '" alt="Pratinjau gambar sampul">' : '<span>Pratinjau gambar sampul</span>') + '</div></section>'
      + '<div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan draf</button><button type="button" class="sm-blog-save-draft" data-publish-article">' + (item.publishedAt ? 'Perbarui publikasi' : 'Terbitkan artikel') + '</button><button type="button" class="sm-blog-export" data-export-draft>Ekspor Markdown</button></div>'
      + '<p class="sm-blog-editor-status" data-editor-status role="status">Draf tersimpan hanya di browser/perangkat ini.</p></form>';
    const form = editor.querySelector('[data-blog-editor-form]');
    const visual = form.querySelector('[data-visual-editor]');
    const source = form.querySelector('[data-html-editor]');
    const bodyField = form.querySelector('[data-blog-body-value]');
    const countWords = value => (String(value || '').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim().match(/        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();S+/g) || []).length;
    const currentContent = () => form.querySelector('[data-editor-mode]').value === 'html' ? source.value : visual.innerHTML;
    const syncBody = () => { bodyField.value = currentContent(); const count = countWords(bodyField.value); const meter=form.querySelector('[data-word-count]'); if(meter) meter.textContent=count.toLocaleString('id-ID')+' / 1.000 kata'; meter?.classList.toggle('is-over-limit',count>1000); };
    const setMode = mode => { if(mode==='html'){source.value=visual.innerHTML;visual.hidden=true;source.hidden=false;} else {visual.innerHTML=source.value;source.hidden=true;visual.hidden=false;} syncBody(); };
    const modeField=form.querySelector('[data-editor-mode]');
    modeField.addEventListener('change',()=>setMode(modeField.value));
    form.querySelector('[data-cover-trigger]')?.addEventListener('click',()=>form.querySelector('[name="coverImageFile"]')?.click());
    visual.addEventListener('input',syncBody); source.addEventListener('input',syncBody);
    let slugEdited=Boolean(item.slug);
    form.querySelector('[name="slug"]').addEventListener('input',()=>{slugEdited=true;});
    form.querySelector('[name="title"]').addEventListener('input',event=>{
      if(slugEdited)return;
      form.querySelector('[name="slug"]').value=String(event.target.value||'').toLowerCase().normalize('NFD').replace(/[        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();u0300-        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,100);
    });
    form.querySelector('[name="category"]').addEventListener('change',event=>{const wrap=form.querySelector('[data-new-category-wrap]');wrap.hidden=event.target.value!=='__new__';if(wrap.hidden)form.querySelector('[name="newCategory"]').value='';});
    form.querySelectorAll('[name="publishMode"]').forEach(input=>input.addEventListener('change',()=>{const scheduled=form.querySelector('[name="publishMode"]:checked').value==='schedule';form.querySelector('[data-schedule-field]').hidden=!scheduled;form.querySelectorAll('.sm-blog-publish-choice label').forEach(label=>label.classList.toggle('is-active',label.querySelector('input')?.checked));const action=form.querySelector('[data-publish-article]');if(action)action.textContent=scheduled?'Jadwalkan artikel':(article?.publishedAt?'Perbarui publikasi':'Terbitkan artikel');}));
    let inlineSelection=null;
    form.querySelectorAll('[data-format]').forEach(button=>button.addEventListener('click',()=>{
      const format=button.dataset.format, target=form.querySelector('[data-editor-mode]').value==='html'?source:visual;
      if(format==='image'){
        if(target===visual){const selection=window.getSelection();inlineSelection={mode:'visual',range:selection&&selection.rangeCount&&visual.contains(selection.anchorNode)?selection.getRangeAt(0).cloneRange():null};}
        else inlineSelection={mode:'html',start:source.selectionStart,end:source.selectionEnd};
        form.querySelector('[data-inline-image]').click();return;
      }
      if(target===visual){visual.focus();if(['bold','italic','underline'].includes(format)){document.execCommand(format,false,null);}else if(format==='h2')document.execCommand('formatBlock',false,'h2');else if(format==='blockquote')document.execCommand('formatBlock',false,'blockquote');else if(format==='ul')document.execCommand('insertUnorderedList',false,null);else if(format==='table')document.execCommand('insertHTML',false,'<table><tbody><tr><td>Isi</td><td>Isi</td></tr><tr><td>Isi</td><td>Isi</td></tr></tbody></table><p></p>');else if(format==='link'){const url=window.prompt('Masukkan alamat tautan');if(url)document.execCommand('createLink',false,url);}else if(format==='image')form.querySelector('[data-inline-image]').click();}
      else {const tags={bold:['<strong>','</strong>'],italic:['<em>','</em>'],underline:['<u>','</u>'],h2:['<h2>','</h2>'],blockquote:['<blockquote>','</blockquote>'],ul:['<ul><li>','</li></ul>'],table:['<table><tbody><tr><td>','</td><td>Isi</td></tr></tbody></table>']};if(tags[format]){const start=target.selectionStart,end=target.selectionEnd,selected=target.value.slice(start,end)||'Teks';target.setRangeText(tags[format][0]+selected+tags[format][1],start,end,'select');}else if(format==='link'){const url=window.prompt('Masukkan alamat tautan');if(url){const start=target.selectionStart,end=target.selectionEnd,selected=target.value.slice(start,end)||'Tautan';target.setRangeText('<a href="'+url.replace(/"/g,'&quot;')+'">'+selected+'</a>',start,end,'select');}}else if(format==='image')form.querySelector('[data-inline-image]').click();}
      syncBody();
    }));
    form.querySelector('[data-inline-image]').addEventListener('change',async event=>{const file=event.target.files?.[0];if(!file)return;try{const src=await compressBlogImage(file);if(inlineSelection?.mode==='html'){const start=inlineSelection.start??source.selectionStart,end=inlineSelection.end??source.selectionEnd,tag='<img src="'+src+'" alt="Gambar artikel">';source.focus();source.setRangeText(tag,start,end,'end');}else{visual.focus();const selection=window.getSelection();if(inlineSelection?.range){selection.removeAllRanges();selection.addRange(inlineSelection.range);}if(!inlineSelection?.range){document.execCommand('insertHTML',false,'<img src="'+src+'" alt="Gambar artikel">');}else{const image=document.createElement('img');image.src=src;image.alt='Gambar artikel';inlineSelection.range.deleteContents();inlineSelection.range.insertNode(image);inlineSelection.range.setStartAfter(image);inlineSelection.range.collapse(true);selection.removeAllRanges();selection.addRange(inlineSelection.range);}}inlineSelection=null;syncBody();}catch(error){const status=form.querySelector('[data-editor-status]');if(status)status.textContent=error.message||'Gambar gagal dimasukkan.';}event.target.value='';});
    syncBody();
    window.scrollTo({ top: 0, behavior: 'instant' });
    editor.querySelector('[name="title"]')?.focus();
  };

  const blogUrl = window.location.origin + routeHref('blog') + '?preview=1';
  root.innerHTML = '<div class="pl-page-shell pl-page-shell--surface pl-page-shell--standard-content sm-blog-page sm-blog-dashboard">'
    + renderPageHeader({ brandHref: routeHref('social'), label: 'PLUITS Blog', rightContent: '', className: 'sm-blog-header' })
    + '<main class="pl-page-main sm-blog-main"><section class="sm-blog-dashboard-heading"><span class="sm-blog-eyebrow">DASHBOARD</span><h1>Dasbor</h1></section>'
    + '<section class="sm-blog-identity-card"><div class="sm-blog-avatar">' + (blogProfile.logoImage ? '<img src="' + blogProfile.logoImage + '" alt="Logo ' + escapeHtml(blogProfile.name) + '">' : '<span>' + escapeHtml((blogProfile.name || 'B').trim().slice(0,1).toUpperCase()) + '</span>') + '</div><div class="sm-blog-identity-copy"><h2>' + escapeHtml(blogProfile.name || 'Blog saya') + '</h2><a class="sm-blog-url" href="' + blogUrl + '" target="_blank" rel="noopener">' + escapeHtml(blogUrl.replace('https://','')) + '</a><div class="sm-blog-identity-actions"><button type="button" data-copy-blog-url>Salin URL</button><button type="button" data-share-blog>Bagikan Blog</button></div></div></section>'
    + '<section class="sm-blog-control-panel" aria-label="Kelola Blog"><a class="sm-blog-control-card sm-blog-control-card--preview" href="' + routeHref('blog') + '?preview=1">' + renderIcon('eye') + '<span><strong>Pratinjau Blog</strong></span></a><button type="button" class="sm-blog-control-card" data-open-blog-settings>' + renderIcon('settings') + '<span><strong>Pengaturan</strong></span></button></section>'
    + '<div class="sm-blog-workspace-create"><button type="button" class="sm-blog-create-button" data-new-article>' + renderIcon('plus') + '<span>' + (drafts.length === 0 ? 'Buat artikel pertama Anda' : 'Buat artikel baru') + '</span></button></div>'
    + '<section class="sm-blog-library" aria-label="Kelola artikel"><div class="sm-blog-status-tabs" role="tablist" aria-label="Status artikel"><button type="button" role="tab" aria-selected="true" data-blog-status-tab="published" class="is-active">' + renderIcon('checkCircle') + '<span>Dipublikasikan</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="draft">' + renderIcon('filePenLine') + '<span>Draf</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="scheduled">' + renderIcon('calendarClock') + '<span>Terjadwal</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="private">' + renderIcon('lock') + '<span>Privat</span></button><button type="button" role="tab" aria-selected="false" data-blog-status-tab="deleted">' + renderIcon('trash2') + '<span>Dihapus</span></button></div>'
    + '<div class="sm-blog-tools sm-blog-tools--search"><label class="sm-blog-search"><input type="search" aria-label="Cari tulisan" data-sm-blog-search placeholder="Cari tulisan…" autocomplete="off">' + renderIcon('search') + '</label></div>'
    + '<div class="sm-blog-editor" data-sm-blog-editor hidden></div><div class="sm-blog-list-heading"><h2 data-blog-list-title>Artikel dipublikasikan</h2><span data-sm-blog-count>0 artikel</span></div><div class="sm-blog-grid" data-sm-blog-article-list></div>'
    + '<p class="sm-blog-preview-note">Draf dan status artikel tersimpan di browser ini.</p></section></main></div>'
    + '';

  root.querySelector('[data-new-article]')?.addEventListener('click', () => navigateToBlogEditor());
  root.querySelector('[data-open-blog-settings]')?.addEventListener('click', () => renderBlogSettings());
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-back-blog-workspace]')) { mountBlogPage({root,user}); window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    if (event.target.closest('[data-copy-blog-url]')) { const url = window.location.origin + routeHref('blog') + '?preview=1'; navigator.clipboard?.writeText(url).then(() => { const b=root.querySelector('[data-copy-blog-url]'); if(b)b.textContent='URL tersalin'; }).catch(() => { const b=root.querySelector('[data-copy-blog-url]'); if(b)b.textContent=url; }); return; }
    if (event.target.closest('[data-share-blog]')) { const url=window.location.origin+routeHref('blog')+'?preview=1'; if(navigator.share) navigator.share({title:blogProfile.name||'PLUITS Blog',url}).catch(()=>{}); else navigator.clipboard?.writeText(url); return; }
    const menuTrigger = event.target.closest('[data-article-menu]'); if(menuTrigger){ const menu=menuTrigger.parentElement.querySelector('[data-article-menu-popover]'); const open=menuTrigger.getAttribute('aria-expanded')==='true'; root.querySelectorAll('[data-article-menu-popover]').forEach(node=>node.hidden=true); root.querySelectorAll('[data-article-menu]').forEach(node=>node.setAttribute('aria-expanded','false')); if(menu){menu.hidden=open;menuTrigger.setAttribute('aria-expanded',String(!open));} return; }
    if(!event.target.closest('.sm-blog-card-menu')){root.querySelectorAll('[data-article-menu-popover]').forEach(node=>node.hidden=true);root.querySelectorAll('[data-article-menu]').forEach(node=>node.setAttribute('aria-expanded','false'));}
    const makeDraft = event.target.closest('[data-make-draft]'); if(makeDraft){const item=drafts.find(a=>a.id===makeDraft.dataset.makeDraft);if(item){item.publishedAt=null;item.scheduledAt=null;delete item.privateAt;item.updatedAt=new Date().toISOString();saveDrafts();activeTab='draft';renderCards();}return;}
    const makePrivate = event.target.closest('[data-make-private]'); if(makePrivate){const item=drafts.find(a=>a.id===makePrivate.dataset.makePrivate);if(item){item.privateAt=new Date().toISOString();item.updatedAt=item.privateAt;saveDrafts();activeTab='private';renderCards();}return;}
    const makePublic = event.target.closest('[data-make-public]'); if(makePublic){const item=drafts.find(a=>a.id===makePublic.dataset.makePublic);if(item){delete item.privateAt;item.publishedAt=item.publishedAt||new Date().toISOString();item.updatedAt=new Date().toISOString();saveDrafts();activeTab='published';renderCards();}return;}
    const trash = event.target.closest('[data-trash-article]'); if(trash){ const item=drafts.find(a=>a.id===trash.dataset.trashArticle); if(item){item.deletedAt=new Date().toISOString();item.updatedAt=item.deletedAt;saveDrafts();renderCards();}return; }
    const restore = event.target.closest('[data-restore-article]'); if(restore){ const item=drafts.find(a=>a.id===restore.dataset.restoreArticle); if(item){delete item.deletedAt;item.updatedAt=new Date().toISOString();saveDrafts();renderCards();}return; }
    const forever = event.target.closest('[data-delete-forever]'); if(forever){ drafts=drafts.filter(a=>a.id!==forever.dataset.deleteForever);saveDrafts();renderCards();return; }
    const publishNow = event.target.closest('[data-publish-now]'); if(publishNow){ const item=drafts.find(a=>a.id===publishNow.dataset.publishNow); if(item){item.publishedAt=new Date().toISOString();delete item.scheduledAt;delete item.privateAt;item.updatedAt=item.publishedAt;saveDrafts();activeTab='published';renderCards();}return; }
    if (event.target.closest('[data-open-template-library]')) { openBlogTemplateLibrary(root,{selected:templateIdFor(blogProfile),onChoose:id=>{const next={...blogProfile,template:id,updatedAt:new Date().toISOString()};try{localStorage.setItem(BLOG_PROFILE_KEY,JSON.stringify(next));Object.assign(blogProfile,next);const status=root.querySelector('[data-blog-settings-status]');if(status)status.textContent='Template Personal Natural berhasil diterapkan.';}catch{}}}); return; }
  });
  root.addEventListener('submit', async (event) => {
    const form=event.target.closest('[data-blog-settings-form]');
    if(!form)return;
    event.preventDefault();
    const data=new FormData(form);
    const name=String(data.get('blogName')||'').trim();
    const username=String(data.get('blogUsername')||'').trim().toLowerCase();
    if(!name||!/^[a-z0-9._]{3,30}$/.test(username)){form.reportValidity();return;}
    const next={...blogProfile,name,username,description:String(data.get('description')||'').trim(),identityDisplay:String(data.get('identityDisplay')||'logo-name'),template:templateIdFor(blogProfile),updatedAt:new Date().toISOString()}; const logoFile=data.get('blogLogoFile'); const heroFile=data.get('blogHeroFile'); if(logoFile?.size)next.logoImage=await compressBlogImage(logoFile); if(heroFile?.size)next.heroImage=await compressBlogImage(heroFile);
    try{localStorage.setItem(BLOG_PROFILE_KEY,JSON.stringify(next));Object.assign(blogProfile,next);const status=form.querySelector('[data-blog-settings-status]');if(status)status.textContent='Pengaturan Blog berhasil disimpan di browser ini.';const heading=root.querySelector('.sm-blog-hero h1');if(heading)heading.textContent=name;renderCards();}
    catch{const status=form.querySelector('[data-blog-settings-status]');if(status)status.textContent='Pengaturan tidak dapat disimpan. Periksa ruang penyimpanan browser.';}
  });
  root.addEventListener('change', async (event) => {
    if (event.target.matches('[name="category"]')) {
      return;
    }
    const input=event.target; const file=input.files?.[0]; if(!file)return;
    const selector=input.name==='blogLogoFile'?'[data-blog-logo-preview]':input.name==='blogHeroFile'?'[data-blog-hero-preview]':'[data-blog-cover-preview]';
    if(!['blogLogoFile','blogHeroFile','coverImageFile'].includes(input.name))return;
    const preview=root.querySelector(selector);if(!preview)return;preview.textContent='Memproses gambar…';
    try{const src=await compressBlogImage(file);preview.innerHTML='<img src="'+src+'" alt="Pratinjau gambar">';}
    catch(error){preview.textContent=error.message||'Gambar gagal diproses.';}
  });
  root.querySelectorAll('[data-blog-status-tab]').forEach(button => button.addEventListener('click', () => { activeTab = button.dataset.blogStatusTab; const title = root.querySelector('[data-blog-list-title]'); if (title) title.textContent = ({published:'Artikel dipublikasikan',draft:'Draf',scheduled:'Artikel terjadwal',private:'Artikel privat',deleted:'Artikel dihapus'})[activeTab]; renderCards(); }));
  root.querySelector('[data-sm-blog-search]')?.addEventListener('input', (event) => { query = event.target.value.trim(); renderCards(); });
  root.addEventListener('click', (event) => {
    const edit = event.target.closest('[data-edit-draft]');
    if (edit) { navigateToBlogEditor(edit.dataset.editDraft); return; }
    if (event.target.closest('[data-close-editor]')) { navigateToBlogDashboard(); return; }
    if (event.target.closest('[data-schedule-article]')) {
      const form=root.querySelector('[data-blog-editor-form]'); if(!form)return;
      const values=new FormData(form), title=String(values.get('title')||'').trim(), body=String(values.get('body')||'').trim(), when=String(values.get('scheduledAt')||'');
      const scheduledAt=when ? new Date(when).toISOString() : '';
      const dateInput=form.querySelector('[name="scheduledAt"]');dateInput?.setCustomValidity('');if(!title||!body||!when||!Number.isFinite(new Date(when).getTime())||new Date(when)<=new Date()){dateInput?.setCustomValidity('Pilih waktu terbit di masa mendatang.');form.reportValidity();return;}
      const previous=drafts.find(item=>item.id===editingId), now=new Date().toISOString(), status=root.querySelector('[data-editor-status]');
      const scheduleArticle=async()=>{try{const file=form.querySelector('[name="coverImageFile"]')?.files?.[0];const coverImage=file?await compressBlogImage(file):(previous?.coverImage||null);const article={id:previous?.id||makeId(),title,category:String(values.get('category')||'').trim(),template:templateIdFor(blogProfile),excerpt:String(values.get('excerpt')||'').trim(),body,coverImage,createdAt:previous?.createdAt||now,updatedAt:now,editCount:previous?Number(previous.editCount||0)+1:0,publishedAt:null,privateAt:null,scheduledAt,deletedAt:null,authorId:'pluits-first-user-bagus'};drafts=previous?drafts.map(item=>item.id===editingId?article:item):[article,...drafts];if(!saveDrafts()){if(status)status.textContent='Penyimpanan browser penuh.';return;}activeTab='scheduled';const titleNode=root.querySelector('[data-blog-list-title]');if(titleNode)titleNode.textContent='Artikel terjadwal';renderCards();if(status)status.textContent='Jadwal artikel tersimpan di browser ini.';mountBlogPage({root,user});}catch(error){if(status)status.textContent=error.message||'Jadwal gagal disimpan.';}};scheduleArticle();return;
    }
    if (event.target.closest('[data-publish-article]')) {
      const form=root.querySelector('[data-blog-editor-form]'); if(!form)return;
      const values=new FormData(form), title=String(values.get('title')||'').trim(), body=String(values.get('body')||'').trim();
      const wordCount=(body.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim().match(/        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();S+/g)||[]).length;
      if(!title||!body||wordCount>1000){if(wordCount>1000){const status=root.querySelector('[data-editor-status]');if(status)status.textContent='Artikel melebihi batas 1.000 kata. Ringkas tulisan sebelum menerbitkan.';}form.reportValidity();return;}
      const now=new Date().toISOString(), previous=drafts.find(item=>item.id===editingId), status=root.querySelector('[data-editor-status]');
      const category=String(values.get('category')==='__new__'?values.get('newCategory'):values.get('category')||'').trim();
      const mode=String(values.get('publishMode')||'now'), scheduledInput=String(values.get('scheduledAt')||'');
      let scheduledAt=null, publishedAt=now;
      if(mode==='schedule'){const date=new Date(scheduledInput);if(!scheduledInput||!Number.isFinite(date.getTime())||date<=new Date()){form.querySelector('[name="scheduledAt"]')?.setCustomValidity('Pilih waktu publikasi di masa mendatang.');form.reportValidity();return;}scheduledAt=date.toISOString();publishedAt=null;}
      const publishArticle=async()=>{try{
        const file=form.querySelector('[name="coverImageFile"]')?.files?.[0], coverImage=file?await compressBlogImage(file):(previous?.coverImage||null);
        const article={id:previous?.id||makeId(),title,category,metaDescription:String(values.get('metaDescription')||'').trim(),slug:String(values.get('slug')||'').trim(),location:String(values.get('location')||'').trim(),editorMode:String(values.get('editorMode')||'visual'),template:templateIdFor(blogProfile),excerpt:String(values.get('metaDescription')||'').trim(),body,coverImage,createdAt:previous?.createdAt||now,updatedAt:now,editCount:previous?Number(previous.editCount||0)+1:0,publishedAt,feedPostedAt:publishedAt,publishToFeed:values.get('publishToFeed')==='on',privateAt:null,scheduledAt,deletedAt:null,authorId:'pluits-first-user-bagus'};
        article.feedPostedAt=article.publishToFeed&&publishedAt?publishedAt:null;
        drafts=previous?drafts.map(item=>item.id===editingId?article:item):[article,...drafts];if(!saveDrafts()){if(status)status.textContent='Penyimpanan browser penuh. Gunakan gambar lebih kecil atau ekspor tulisan.';return;}
        if(scheduledAt){activeTab='scheduled';if(status)status.textContent='Artikel berhasil dijadwalkan. Artikel akan masuk publikasi pada waktu yang dipilih.';}else{activeTab='published';if(status)status.textContent='Artikel berhasil diterbitkan.';}
        mountBlogPage({root,user});
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();return;
    }
    if (event.target.closest('[data-export-draft]')) {
      const form = root.querySelector('[data-blog-editor-form]');
      if (!form) return;
      const values = new FormData(form);
      const markdown = '# ' + values.get('title') + '        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n' + values.get('excerpt') + '        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n' + values.get('body');
      const blob = new Blob([markdown], { type:'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a'); link.href = url; link.download = (String(values.get('title') || 'tulisan').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'tulisan') + '.md'; link.click();
      URL.revokeObjectURL(url);
    }
  });
  root.addEventListener('submit', (event) => {
    const form = event.target.closest('[data-blog-editor-form]');
    if (!form) return;
    event.preventDefault();
    const values = new FormData(form);
    const title = String(values.get('title') || '').trim();
    const body = String(values.get('body') || '').trim();
    if (!title || !body) return;
    const now = new Date().toISOString();
    const previous = drafts.find((item) => item.id === editingId);
    const status = root.querySelector('[data-editor-status]');
    const saveArticle = async () => {
      try {
        const selectedFile = form.querySelector('[name="coverImageFile"]')?.files?.[0];
        const coverImage = selectedFile ? await compressBlogImage(selectedFile) : (previous?.coverImage || null);
        const wordCount=(body.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').trim().match(/        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();S+/g)||[]).length;
        if(wordCount>1000){if(status)status.textContent='Artikel melebihi batas 1.000 kata.';return;}
        const category=String(values.get('category')==='__new__'?values.get('newCategory'):values.get('category')||'').trim();
        const article = { id: previous?.id || makeId(), title, category, metaDescription:String(values.get('metaDescription')||'').trim(), slug:String(values.get('slug')||'').trim(), location:String(values.get('location')||'').trim(), editorMode:String(values.get('editorMode')||'visual'), template: templateIdFor(blogProfile), excerpt: String(values.get('metaDescription') || '').trim(), body, coverImage, createdAt: previous?.createdAt || now, updatedAt: now, editCount:previous?Number(previous.editCount||0)+1:0, publishedAt:null, privateAt:null, scheduledAt:null, deletedAt:null, authorId:'pluits-first-user-bagus' };
        drafts = previous ? drafts.map((item) => item.id === editingId ? article : item) : [article, ...drafts];
        if (!saveDrafts()) { if (status) status.textContent = 'Penyimpanan browser penuh. Gunakan gambar lebih kecil atau ekspor tulisan.'; return; }
        if (status) status.textContent = 'Draf tersimpan di browser ini pada ' + formatDate(now) + '. Perangkat lain belum dapat melihatnya.';
        mountBlogPage({root,user});
      } catch (error) { if (status) status.textContent = error.message || 'Gambar gagal diunggah.'; }
    };
    saveArticle();
  });
  if (isEditorRoute) {
    const articleId = routeQuery.get('article');
    const article = articleId ? drafts.find(item => String(item.id) === articleId && !item.deletedAt) : null;
    if (articleId && !article) { navigateToBlogDashboard(); return () => {}; }
    renderEditor(article);
  } else {
    renderCards();
  }
  return () => {};
}


/** Mounts the private Blog workspace used by the Create flow. Drafts are device-local. */
export function mountProfileBlogPanel({ root, startInEditor = false } = {}) {
  if (!root) return () => {};
  let drafts = readDrafts(), editingId = null, category = 'Semua', query = '';
  const save = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts)); return true; } catch { return false; } };
  root.innerHTML = '<div class="sm-blog-page sm-blog-profile-blog"><section class="sm-blog-hero"><span class="sm-blog-eyebrow">BLOG PERSONAL · BAGUS KRISTIAN SIANTURI</span><h1>Ruang cerita saya</h1><p>Tulis, simpan, dan kelola artikel dari ruang Create.</p><button type="button" class="sm-blog-create-button" data-profile-blog-new>' + renderIcon('plus') + '<span>Tulis artikel</span></button></section><section class="sm-blog-library" aria-label="Artikel blog"><div class="sm-blog-tools"><div class="sm-blog-categories" role="group" aria-label="Filter kategori">' + ['Semua', ...new Set(drafts.map(article => String(article.category || '').trim()).filter(Boolean))].map((v) => '<button type="button" data-profile-blog-category="' + v + '" class="' + (v === category ? 'is-active' : '') + '" aria-pressed="' + String(v === category) + '">' + v + '</button>').join('') + '</div><label class="sm-blog-search"><span class="sr-only">Cari tulisan</span>' + renderIcon('search') + '<input type="search" data-profile-blog-search placeholder="Cari tulisan…" autocomplete="off"></label></div><div class="sm-blog-editor" data-profile-blog-editor hidden></div><div class="sm-blog-list-heading"><h2>Tulisan saya</h2><span data-profile-blog-count>0 draf</span></div><div class="sm-blog-grid" data-profile-blog-list></div><p class="sm-blog-preview-note">Draf tersimpan di perangkat ini dan belum terlihat oleh pengunjung lain. Publikasi umum memerlukan layanan penyimpanan dan penerbitan yang aman.</p></section></div>';
  const list = () => {
    const filtered = drafts.filter((a) => (category === 'Semua' || a.category === category) && (a.title + ' ' + a.excerpt + ' ' + a.category).toLocaleLowerCase('id-ID').includes(query.toLocaleLowerCase('id-ID')));
    const target = root.querySelector('[data-profile-blog-list]');
    target.innerHTML = filtered.length ? filtered.map((a) => '<article class="sm-blog-card"><div class="sm-blog-card-art sm-blog-card-art--journal"><span>' + escapeHtml(a.category) + '</span></div><div class="sm-blog-card-copy"><div class="sm-blog-card-meta"><span>' + escapeHtml(a.category) + '</span><span>Draf</span></div><h2>' + escapeHtml(a.title || 'Tulisan tanpa judul') + '</h2><p>' + escapeHtml(a.excerpt || 'Belum ada ringkasan.') + '</p><div class="sm-blog-card-byline"><span>' + AUTHOR + '</span><span>Diubah ' + escapeHtml(formatDate(a.updatedAt)) + '</span></div><button type="button" class="sm-blog-edit-action" data-profile-blog-edit="' + escapeHtml(a.id) + '">Lanjutkan menulis</button></div></article>').join('') : '<div class="sm-blog-empty" role="status"><strong>' + (drafts.length ? 'Tidak ada tulisan yang cocok.' : 'Belum ada tulisan di sini.') + '</strong><p>Mulai artikel pertama dari tombol Tulis artikel.</p></div>';
    root.querySelector('[data-profile-blog-count]').textContent = filtered.length + ' draf';
  };
  const openEditor = (a = null) => {
    editingId = a?.id || null;
    const v = a || {title:'',category:'',excerpt:'',body:''};
    const target = root.querySelector('[data-profile-blog-editor]');
    target.hidden = false;
    target.innerHTML = '<form class="sm-blog-editor-form" data-profile-blog-form><div class="sm-blog-editor-heading"><div><span class="sm-blog-eyebrow">EDITOR ARTIKEL</span><h2>' + (a ? 'Lanjutkan tulisan' : 'Artikel baru') + '</h2></div><button type="button" class="sm-blog-editor-close" data-profile-blog-close aria-label="Tutup editor">×</button></div><label>Judul artikel<input name="title" maxlength="140" required value="' + escapeHtml(v.title) + '" placeholder="Tulis judul artikel"></label><label>Subkategori (opsional)<input name="category" maxlength="40" value="' + escapeHtml(v.category || '') + '" placeholder="Buat subkategori sendiri"></label><label>Ringkasan<textarea name="excerpt" rows="2" maxlength="260" placeholder="Ringkasan singkat untuk pembaca">' + escapeHtml(v.excerpt) + '</textarea></label><label class="sm-blog-body-label">Isi artikel<textarea name="body" rows="12" required placeholder="Mulai menulis cerita Anda…">' + escapeHtml(v.body) + '</textarea></label><div class="sm-blog-editor-actions"><button type="submit" class="sm-blog-save-draft">Simpan draf</button><button type="button" class="sm-blog-export" data-profile-blog-export>Ekspor Markdown</button></div><p class="sm-blog-editor-status" data-profile-blog-status role="status">Draf hanya tersimpan di browser/perangkat ini.</p></form>';
    target.scrollIntoView({behavior:'smooth',block:'start'});
  };
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-profile-blog-new]')) { openEditor(); return; }
    const f = event.target.closest('[data-profile-blog-category]');
    if (f) { category=f.dataset.profileBlogCategory; root.querySelectorAll('[data-profile-blog-category]').forEach((b)=>{const on=b===f;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));});list();return; }
    const e = event.target.closest('[data-profile-blog-edit]');
    if (e) { openEditor(drafts.find((a)=>a.id===e.dataset.profileBlogEdit));return; }
    if (event.target.closest('[data-profile-blog-close]')) { root.querySelector('[data-profile-blog-editor]').hidden=true;return; }
    if (event.target.closest('[data-profile-blog-export]')) { const form=root.querySelector('[data-profile-blog-form]');if(!form)return;const d=new FormData(form);const md='# '+d.get('title')+'        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n'+d.get('excerpt')+'        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n        navigateToBlogDashboard();
      }catch(error){if(status)status.textContent=error.message||'Artikel gagal disimpan.';}};
      publishArticle();n'+d.get('body');const url=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=(String(d.get('title')||'artikel').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'artikel')+'.md';link.click();URL.revokeObjectURL(url); }
  });
  root.addEventListener('input',(event)=>{if(event.target.matches('[data-profile-blog-search]')){query=event.target.value.trim();list();}});
  root.addEventListener('submit',(event)=>{
    const form=event.target.closest('[data-profile-blog-form]');if(!form)return;event.preventDefault();
    const d=new FormData(form),title=String(d.get('title')||'').trim(),body=String(d.get('body')||'').trim();if(!title||!body)return;
    const now=new Date().toISOString(),previous=drafts.find((a)=>a.id===editingId);
    const article={id:previous?.id||makeId(),title,category:String(d.get('category') || '').trim(),excerpt:String(d.get('excerpt')||'').trim(),body,createdAt:previous?.createdAt||now,updatedAt:now,authorId:'pluits-first-user-bagus'};
    drafts=previous?drafts.map((a)=>a.id===editingId?article:a):[article,...drafts];
    if(!save()){root.querySelector('[data-profile-blog-status]').textContent='Penyimpanan perangkat tidak tersedia. Ekspor Markdown agar tulisan tidak hilang.';return;}
    root.querySelector('[data-profile-blog-status]').textContent='Draf tersimpan di perangkat ini · '+formatDate(now)+'. Belum diterbitkan untuk umum.';list();
  });
  list();
  if (startInEditor) openEditor();
  return () => root.replaceChildren();
}
