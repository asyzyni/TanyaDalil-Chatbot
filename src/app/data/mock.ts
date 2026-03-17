import { Message } from '../types';

export const MOCK_RESPONSE_SABAR: Message = {
  id: 'mock-sabar',
  role: 'assistant',
  content: 'Sabar adalah salah satu sifat mulia yang sangat dianjurkan dalam Islam. Allah SWT berjanji akan selalu bersama orang-orang yang bersabar dan memberikan pahala yang tanpa batas bagi mereka yang mampu menahan diri dalam ketaatan, menjauhi maksiat, serta tabah menghadapi ujian kehidupan.',
  references: [
    {
      type: 'quran',
      title: 'Surah Al-Baqarah',
      metadata: 'Ayat 153',
      arabic: 'يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
      translation: 'Wahai orang-orang yang beriman! Mohonlah pertolongan (kepada Allah) dengan sabar dan salat. Sungguh, Allah beserta orang-orang yang sabar.'
    }
  ]
};

export const MOCK_RESPONSE_NIAT: Message = {
  id: 'mock-niat',
  role: 'assistant',
  content: 'Niat merupakan fondasi dari setiap amal perbuatan dalam Islam. Suatu kebaikan baru akan bernilai ibadah dan mendatangkan pahala jika didasari dengan niat yang ikhlas semata-mata karena Allah SWT. Hadits ini menjadi pengingat utama bagi setiap muslim sebelum memulai aktivitas apapun.',
  references: [
    {
      type: 'hadith',
      title: 'Shahih Bukhari',
      metadata: 'No. 1 • Shahih',
      arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
      translation: 'Sesungguhnya segala amalan itu bergantung pada niatnya, dan setiap orang akan mendapatkan apa yang ia niatkan.'
    }
  ]
};

export const MOCK_RESPONSE_GENERIC: Message = {
  id: 'mock-generic',
  role: 'assistant',
  content: 'Maaf, ini adalah versi demonstrasi. Namun, Anda dapat melihat contoh pencarian bermakna lainnya dengan mengeklik salah satu rekomendasi atau topik populer di sebelah kiri.',
};
