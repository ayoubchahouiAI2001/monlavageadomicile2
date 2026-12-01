import LegalPage from './LegalPage.jsx'

const content = {
  fr: {
    title: 'Conditions générales',
    updated: 'Dernière mise à jour : novembre 2026',
    sections: [
      { h: 'Réservation', p: 'Toute intervention est confirmée par téléphone ou WhatsApp, avec le tarif, l’adresse et le créneau convenus.' },
      { h: 'Accès au véhicule', p: 'Le client garantit un emplacement accessible et autorisé pour le lavage. Les objets de valeur doivent être retirés du véhicule avant l’intervention.' },
      { h: 'Annulation', p: 'Merci de nous prévenir au moins 2 heures à l’avance en cas d’annulation ou de report du rendez-vous.' },
      { h: 'Paiement', p: 'Le paiement s’effectue à la fin de l’intervention, après contrôle du résultat avec le client.' },
    ],
  },
  ar: {
    title: 'الشروط العامة',
    updated: 'آخر تحديث: نونبر 2026',
    sections: [
      { h: 'الحجز', p: 'يتم تأكيد كل خدمة عبر الهاتف أو واتساب، مع السعر والعنوان والموعد المتفق عليها.' },
      { h: 'الوصول إلى السيارة', p: 'يضمن الزبون مكانًا متاحًا ومسموحًا به للغسيل. يجب إخراج الأغراض الثمينة من السيارة قبل البدء.' },
      { h: 'الإلغاء', p: 'المرجو إخبارنا قبل ساعتين على الأقل في حالة إلغاء الموعد أو تأجيله.' },
      { h: 'الأداء', p: 'يتم الأداء عند انتهاء الخدمة، بعد مراجعة النتيجة مع الزبون.' },
    ],
  },
}

export default function Terms() {
  return <LegalPage content={content} />
}
