const formConfig = {
  fields: [
    {
      id: 'customerName',
      label: 'Kundenname',
      type: 'text',
    },
    {
      id: 'productCategory',
      label: 'Produktkategorie',
      type: 'select',
      options: [
        { value: 'cat_a', label: 'Analytik & Diagnostik' },
        { value: 'cat_b', label: 'Praxisbedarf' },
        { value: 'cat_c', label: 'Medizintechnik' },
      ],
    },
    {
      id: 'product',
      label: 'Produkt',
      type: 'select',
      options: [], // Will be populated based on productCategory
    },
    {
      id: 'quantity',
      label: 'Menge',
      type: 'number',
    },
  ],
  dependencies: {
    product: {
      cat_a: [
        { value: 'prod_a1', label: 'Blutdruckmessgerät B-100' },
        { value: 'prod_a2', label: 'Analysegerät X-Stream' },
      ],
      cat_b: [
        { value: 'prod_b1', label: 'Skalpelle (100 Stk.)' },
        { value: 'prod_b2', label: 'Desinfektionsmittel (5L)' },
      ],
      cat_c: [
        { value: 'prod_c1', label: 'Ultraschallgerät S-Pro' },
        { value: 'prod_c2', label: 'EKG-Monitor E-500' },
      ],
    },
  },
};

export default formConfig;