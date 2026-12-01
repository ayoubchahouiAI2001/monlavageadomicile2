import LegalPage from './LegalPage.jsx'

// TODO: have this reviewed for compliance with Moroccan law 09-08 (CNDP) before going live.
const content = {
  fr: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : novembre 2026',
    sections: [
      { h: 'Données collectées', p: 'Lorsque vous remplissez le formulaire, nous recueillons votre nom, votre téléphone, votre e-mail, votre adresse, la marque et le modèle du véhicule, le service souhaité, votre message et les photos éventuelles.' },
      { h: 'Utilisation', p: 'Ces informations servent uniquement à vous recontacter, à établir un tarif et à organiser votre lavage à domicile. Elles ne sont ni vendues ni partagées à des fins commerciales.' },
      { h: 'Conservation', p: 'Vos données sont conservées le temps nécessaire au traitement de votre demande et à la relation client, puis supprimées.' },
      { h: 'Vos droits', p: 'Conformément à la loi 09-08 relative à la protection des données personnelles, vous disposez d’un droit d’accès, de rectification et d’opposition. Contactez-nous pour l’exercer.' },
    ],
  },
  ar: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: نونبر 2026',
    sections: [
      { h: 'البيانات التي نجمعها', p: 'عند ملء الاستمارة، نجمع اسمك، رقم هاتفك، بريدك الإلكتروني، العنوان، علامة وطراز السيارة، الخدمة المطلوبة، رسالتك والصور إن وُجدت.' },
      { h: 'الاستخدام', p: 'تُستعمل هذه المعلومات فقط للتواصل معك، وتحديد السعر وتنظيم غسيل سيارتك في منزلك. لا تُباع ولا تُشارك لأغراض تجارية.' },
      { h: 'مدة الحفظ', p: 'تُحفظ بياناتك طوال المدة اللازمة لمعالجة طلبك والعلاقة مع الزبون، ثم تُحذف.' },
      { h: 'حقوقك', p: 'وفقًا للقانون 09-08 المتعلق بحماية المعطيات الشخصية، لك الحق في الولوج والتصحيح والاعتراض. تواصل معنا لممارسة هذا الحق.' },
    ],
  },
}

export default function PrivacyPolicy() {
  return <LegalPage content={content} />
}
