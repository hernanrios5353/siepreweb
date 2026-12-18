import { computed, onMounted, reactive, ref } from 'vue';
import { useProductsStore } from '@/stores/products.store';
import { HttpError } from '@/services/http';
import { formatCurrency } from '@/utils/formatters';
import UiButton from '@/components/ui/UiButton.vue';
import UiInput from '@/components/ui/UiInput.vue';
import UiSelect from '@/components/ui/UiSelect.vue';
import UiCard from '@/components/ui/UiCard.vue';
import UiBadge from '@/components/ui/UiBadge.vue';
import UiAlert from '@/components/ui/UiAlert.vue';
import UiSpinner from '@/components/ui/UiSpinner.vue';
import UiEmptyState from '@/components/ui/UiEmptyState.vue';
import UiPagination from '@/components/ui/UiPagination.vue';
import UiModal from '@/components/ui/UiModal.vue';
import UiConfirmDialog from '@/components/ui/UiConfirmDialog.vue';
const store = useProductsStore();
onMounted(() => {
    void store.fetchAll();
});
// ---- Filtros ----
const search = ref('');
const categoryFilter = ref('');
const categoryOptions = computed(() => {
    const set = new Set(store.items.map((p) => p.category));
    return [
        { value: '', label: 'Todas las categorías' },
        ...Array.from(set).sort().map((c) => ({ value: c, label: c })),
    ];
});
const filtered = computed(() => {
    const term = search.value.trim().toLowerCase();
    return store.items.filter((p) => {
        const matchesTerm = !term ||
            p.name.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term);
        const matchesCategory = !categoryFilter.value || p.category === categoryFilter.value;
        return matchesTerm && matchesCategory;
    });
});
function clearFilters() {
    search.value = '';
    categoryFilter.value = '';
}
// ---- Paginación ----
const page = ref(1);
const pageSize = 10;
const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / pageSize)));
const paged = computed(() => {
    const start = (page.value - 1) * pageSize;
    return filtered.value.slice(start, start + pageSize);
});
function onPageChange(next) {
    page.value = next;
}
const emptyForm = () => ({
    name: '',
    category: '',
    stock: 0,
    price: 0,
});
const showForm = ref(false);
const editingId = ref(null);
const form = reactive(emptyForm());
const fieldErrors = reactive({
    name: '',
    category: '',
    stock: '',
    price: '',
});
const formError = ref(null);
const saving = ref(false);
function resetErrors() {
    fieldErrors.name = '';
    fieldErrors.category = '';
    fieldErrors.stock = '';
    fieldErrors.price = '';
    formError.value = null;
}
function openCreate() {
    editingId.value = null;
    Object.assign(form, emptyForm());
    resetErrors();
    showForm.value = true;
}
function openEdit(product) {
    editingId.value = product.id;
    Object.assign(form, {
        name: product.name,
        category: product.category,
        stock: product.stock,
        price: product.price,
    });
    resetErrors();
    showForm.value = true;
}
function closeForm() {
    showForm.value = false;
    editingId.value = null;
    resetErrors();
}
function validate() {
    resetErrors();
    let ok = true;
    if (form.name.trim().length < 2) {
        fieldErrors.name = 'Mínimo 2 caracteres.';
        ok = false;
    }
    if (form.category.trim().length < 2) {
        fieldErrors.category = 'Mínimo 2 caracteres.';
        ok = false;
    }
    if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
        fieldErrors.stock = 'Entero mayor o igual a 0.';
        ok = false;
    }
    const price = Number(form.price);
    if (Number.isNaN(price) || price <= 0) {
        fieldErrors.price = 'Mayor que 0.';
        ok = false;
    }
    else if (Math.round(price * 100) !== price * 100) {
        fieldErrors.price = 'Máximo 2 decimales.';
        ok = false;
    }
    return ok;
}
async function onSubmit() {
    if (!validate())
        return;
    saving.value = true;
    formError.value = null;
    const dto = {
        name: form.name.trim(),
        category: form.category.trim(),
        stock: Number(form.stock),
        price: Number(form.price),
    };
    try {
        if (editingId.value) {
            await store.update(editingId.value, dto);
        }
        else {
            await store.create(dto);
        }
        closeForm();
    }
    catch (error) {
        if (error instanceof HttpError) {
            formError.value =
                error.status === 0
                    ? 'No se pudo conectar con el servidor.'
                    : error.message;
        }
        else {
            formError.value = 'Ocurrió un error inesperado.';
        }
    }
    finally {
        saving.value = false;
    }
}
// ---- Eliminar con confirmación ----
const confirmOpen = ref(false);
const productToDelete = ref(null);
const deleting = ref(false);
function askDelete(product) {
    productToDelete.value = product;
    confirmOpen.value = true;
}
function cancelDelete() {
    confirmOpen.value = false;
    productToDelete.value = null;
}
async function confirmDelete() {
    const target = productToDelete.value;
    if (!target)
        return;
    deleting.value = true;
    store.error = null;
    try {
        await store.remove(target.id);
        confirmOpen.value = false;
        productToDelete.value = null;
    }
    catch (error) {
        if (error instanceof HttpError) {
            store.error = error.message;
        }
        else {
            store.error = 'No se pudo eliminar el producto.';
        }
    }
    finally {
        deleting.value = false;
    }
}
function stockVariant(stock) {
    if (stock === 0)
        return 'danger';
    if (stock <= 10)
        return 'warning';
    return 'success';
}
const __VLS_ctx = {};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
void __VLS_ctx, __VLS_components, __VLS_intrinsics, __VLS_directives;
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
void {};
const __VLS_dotValueBindings = () => ({
    store: {},
    filtered: {},
    editingId: {},
    form: {},
    fieldErrors: {},
    formError: {},
    productToDelete: {},
});
const __VLS_template = () => {
    const { store, filtered, editingId, form, fieldErrors, formError, productToDelete } = __VLS_dotValueBindings();
    void {};
    /** @type {__VLS_StyleScopedClasses['table']} */ ;
    /** @type {__VLS_StyleScopedClasses['table']} */ ;
    /** @type {__VLS_StyleScopedClasses['table']} */ ;
    /** @type {__VLS_StyleScopedClasses['table']} */ ;
    /** @type {__VLS_StyleScopedClasses['toolbar']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
        ...{ class: "page" },
    });
    /** @type {__VLS_StyleScopedClasses['page']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.header, __VLS_intrinsics.header)({
        ...{ class: "page__head" },
    });
    /** @type {__VLS_StyleScopedClasses['page__head']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({});
    __VLS_asFunctionalElement1(__VLS_intrinsics.h1, __VLS_intrinsics.h1)({
        ...{ class: "page__title" },
    });
    /** @type {__VLS_StyleScopedClasses['page__title']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "page__subtitle" },
    });
    /** @type {__VLS_StyleScopedClasses['page__subtitle']} */ ;
    const __VLS_0 = UiButton || UiButton;
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new {}({
        // @ts-ignore
        ...{ 'onClick': {} },
    }));
    const __VLS_2 = __VLS_1({
        ...{ 'onClick': {} },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    let __VLS_5;
    const __VLS_6 = {
        /** @type {typeof __VLS_5.click} */
        onClick: (openCreate),
    };
    void __VLS_6;
    var __VLS_3;
    var __VLS_4;
    const { default: __VLS_7 } = __VLS_nonNull(__VLS_3.slots);
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "toolbar" },
    });
    /** @type {__VLS_StyleScopedClasses['toolbar']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "toolbar__search" },
    });
    /** @type {__VLS_StyleScopedClasses['toolbar__search']} */ ;
    const __VLS_8 = UiInput;
    // @ts-ignore
    const __VLS_9 = __VLS_asFunctionalComponent1(__VLS_8, new {}({
        // @ts-ignore
        modelValue: (__VLS_unwrap(search, {})[0]),
        // @ts-ignore
        type: "search",
        // @ts-ignore
        placeholder: "Buscar por nombre o categoría",
        // @ts-ignore
        'aria-label': "Buscar productos",
    }));
    const __VLS_10 = __VLS_9({
        modelValue: (__VLS_unwrap(search, {})[0]),
        type: "search",
        placeholder: "Buscar por nombre o categoría",
        'aria-label': "Buscar productos",
    }, ...__VLS_functionalComponentArgsRest(__VLS_9));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "toolbar__select" },
    });
    /** @type {__VLS_StyleScopedClasses['toolbar__select']} */ ;
    const __VLS_13 = UiSelect;
    // @ts-ignore
    const __VLS_14 = __VLS_asFunctionalComponent1(__VLS_13, new {}({
        // @ts-ignore
        modelValue: (__VLS_unwrap(categoryFilter, {})[0]),
        // @ts-ignore
        options: (__VLS_unwrap(categoryOptions, {})[0]),
        // @ts-ignore
        'aria-label': "Filtrar por categoría",
    }));
    const __VLS_15 = __VLS_14({
        modelValue: (__VLS_unwrap(categoryFilter, {})[0]),
        options: (__VLS_unwrap(categoryOptions, {})[0]),
        'aria-label': "Filtrar por categoría",
    }, ...__VLS_functionalComponentArgsRest(__VLS_14));
    if (store.value.error) {
        const __VLS_18 = UiAlert || UiAlert;
        // @ts-ignore
        const __VLS_19 = __VLS_asFunctionalComponent1(__VLS_18, new {}({
            // @ts-ignore
            variant: "error",
        }));
        const __VLS_20 = __VLS_19({
            variant: "error",
        }, ...__VLS_functionalComponentArgsRest(__VLS_19));
        var __VLS_21;
        const { default: __VLS_23 } = __VLS_nonNull(__VLS_21.slots);
        (store.value.error);
        const __VLS_24 = UiButton || UiButton;
        // @ts-ignore
        const __VLS_25 = __VLS_asFunctionalComponent1(__VLS_24, new {}({
            // @ts-ignore
            ...{ 'onClick': {} },
            // @ts-ignore
            variant: "ghost",
            // @ts-ignore
            size: "sm",
        }));
        const __VLS_26 = __VLS_25({
            ...{ 'onClick': {} },
            variant: "ghost",
            size: "sm",
        }, ...__VLS_functionalComponentArgsRest(__VLS_25));
        let __VLS_29;
        const __VLS_30 = {
            /** @type {typeof __VLS_29.click} */
            onClick: (...[$event]) => {
                void $event;
                if (!(store.value.error))
                    throw 0;
                return (store.value.fetchAll());
                // @ts-ignore
                [search, categoryFilter, categoryOptions, store, store, store,];
            },
        };
        void __VLS_30;
        var __VLS_27;
        var __VLS_28;
        const { default: __VLS_31 } = __VLS_nonNull(__VLS_27.slots);
        // @ts-ignore
        [];
        // @ts-ignore
        [];
    }
    const __VLS_32 = UiCard || UiCard;
    // @ts-ignore
    const __VLS_33 = __VLS_asFunctionalComponent1(__VLS_32, new {}({}));
    const __VLS_34 = __VLS_33({}, ...__VLS_functionalComponentArgsRest(__VLS_33));
    var __VLS_35;
    const { default: __VLS_37 } = __VLS_nonNull(__VLS_35.slots);
    if (store.value.loading) {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "center" },
        });
        /** @type {__VLS_StyleScopedClasses['center']} */ ;
        const __VLS_38 = UiSpinner;
        // @ts-ignore
        const __VLS_39 = __VLS_asFunctionalComponent1(__VLS_38, new {}({}));
        const __VLS_40 = __VLS_39({}, ...__VLS_functionalComponentArgsRest(__VLS_39));
        __VLS_asFunctionalElement1(__VLS_intrinsics.span, __VLS_intrinsics.span)({
            ...{ class: "muted" },
        });
        /** @type {__VLS_StyleScopedClasses['muted']} */ ;
    }
    else if (store.value.items.length === 0) {
        const __VLS_43 = UiEmptyState || UiEmptyState;
        // @ts-ignore
        const __VLS_44 = __VLS_asFunctionalComponent1(__VLS_43, new {}({
            // @ts-ignore
            title: "Aún no hay productos",
            // @ts-ignore
            description: "Crea el primer producto del catálogo.",
        }));
        const __VLS_45 = __VLS_44({
            title: "Aún no hay productos",
            description: "Crea el primer producto del catálogo.",
        }, ...__VLS_functionalComponentArgsRest(__VLS_44));
        var __VLS_46;
        const { default: __VLS_48 } = __VLS_nonNull(__VLS_46.slots);
        {
            const { action: __VLS_49 } = __VLS_nonNull(__VLS_46.slots);
            const __VLS_50 = UiButton || UiButton;
            // @ts-ignore
            const __VLS_51 = __VLS_asFunctionalComponent1(__VLS_50, new {}({
                // @ts-ignore
                ...{ 'onClick': {} },
            }));
            const __VLS_52 = __VLS_51({
                ...{ 'onClick': {} },
            }, ...__VLS_functionalComponentArgsRest(__VLS_51));
            let __VLS_55;
            const __VLS_56 = {
                /** @type {typeof __VLS_55.click} */
                onClick: (openCreate),
            };
            void __VLS_56;
            var __VLS_53;
            var __VLS_54;
            const { default: __VLS_57 } = __VLS_nonNull(__VLS_53.slots);
            // @ts-ignore
            [store, store,];
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
    }
    else if (filtered.value.length === 0) {
        const __VLS_58 = UiEmptyState || UiEmptyState;
        // @ts-ignore
        const __VLS_59 = __VLS_asFunctionalComponent1(__VLS_58, new {}({
            // @ts-ignore
            title: "Sin coincidencias",
            // @ts-ignore
            description: "Ningún producto coincide con el filtro actual.",
        }));
        const __VLS_60 = __VLS_59({
            title: "Sin coincidencias",
            description: "Ningún producto coincide con el filtro actual.",
        }, ...__VLS_functionalComponentArgsRest(__VLS_59));
        var __VLS_61;
        const { default: __VLS_63 } = __VLS_nonNull(__VLS_61.slots);
        {
            const { action: __VLS_64 } = __VLS_nonNull(__VLS_61.slots);
            const __VLS_65 = UiButton || UiButton;
            // @ts-ignore
            const __VLS_66 = __VLS_asFunctionalComponent1(__VLS_65, new {}({
                // @ts-ignore
                ...{ 'onClick': {} },
                // @ts-ignore
                variant: "secondary",
            }));
            const __VLS_67 = __VLS_66({
                ...{ 'onClick': {} },
                variant: "secondary",
            }, ...__VLS_functionalComponentArgsRest(__VLS_66));
            let __VLS_70;
            const __VLS_71 = {
                /** @type {typeof __VLS_70.click} */
                onClick: (clearFilters),
            };
            void __VLS_71;
            var __VLS_68;
            var __VLS_69;
            const { default: __VLS_72 } = __VLS_nonNull(__VLS_68.slots);
            // @ts-ignore
            [filtered,];
            // @ts-ignore
            [];
        }
        // @ts-ignore
        [];
    }
    else {
        __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
            ...{ class: "table-wrap" },
        });
        /** @type {__VLS_StyleScopedClasses['table-wrap']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.table, __VLS_intrinsics.table)({
            ...{ class: "table" },
        });
        /** @type {__VLS_StyleScopedClasses['table']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.thead, __VLS_intrinsics.thead)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({});
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            ...{ class: "num" },
        });
        /** @type {__VLS_StyleScopedClasses['num']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            ...{ class: "num" },
        });
        /** @type {__VLS_StyleScopedClasses['num']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.th, __VLS_intrinsics.th)({
            ...{ class: "actions-col" },
        });
        /** @type {__VLS_StyleScopedClasses['actions-col']} */ ;
        __VLS_asFunctionalElement1(__VLS_intrinsics.tbody, __VLS_intrinsics.tbody)({});
        const __VLS_73 = __VLS_tryAsConstant((__VLS_unwrap(paged, {})[0]));
        for (const [p] of __VLS_vFor(__VLS_nonNull(__VLS_73))) {
            __VLS_asFunctionalElement1(__VLS_intrinsics.tr, __VLS_intrinsics.tr)({
                key: (p.id),
            });
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "strong" },
            });
            /** @type {__VLS_StyleScopedClasses['strong']} */ ;
            (p.name);
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({});
            (p.category);
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "num" },
            });
            /** @type {__VLS_StyleScopedClasses['num']} */ ;
            const __VLS_74 = UiBadge || UiBadge;
            // @ts-ignore
            const __VLS_75 = __VLS_asFunctionalComponent1(__VLS_74, new {}({
                // @ts-ignore
                variant: (stockVariant(p.stock)),
            }));
            const __VLS_76 = __VLS_75({
                variant: (stockVariant(p.stock)),
            }, ...__VLS_functionalComponentArgsRest(__VLS_75));
            var __VLS_77;
            const { default: __VLS_79 } = __VLS_nonNull(__VLS_77.slots);
            (p.stock);
            // @ts-ignore
            [paged,];
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "num" },
            });
            /** @type {__VLS_StyleScopedClasses['num']} */ ;
            (__VLS_unwrap(formatCurrency, {})[0](p.price));
            __VLS_asFunctionalElement1(__VLS_intrinsics.td, __VLS_intrinsics.td)({
                ...{ class: "actions-col" },
            });
            /** @type {__VLS_StyleScopedClasses['actions-col']} */ ;
            const __VLS_80 = UiButton || UiButton;
            // @ts-ignore
            const __VLS_81 = __VLS_asFunctionalComponent1(__VLS_80, new {}({
                // @ts-ignore
                ...{ 'onClick': {} },
                // @ts-ignore
                variant: "ghost",
                // @ts-ignore
                size: "sm",
            }));
            const __VLS_82 = __VLS_81({
                ...{ 'onClick': {} },
                variant: "ghost",
                size: "sm",
            }, ...__VLS_functionalComponentArgsRest(__VLS_81));
            let __VLS_85;
            const __VLS_86 = {
                /** @type {typeof __VLS_85.click} */
                onClick: (...[$event]) => {
                    void $event;
                    if (!!(store.value.loading))
                        throw 0;
                    if (!!(store.value.items.length === 0))
                        throw 0;
                    if (!!(filtered.value.length === 0))
                        throw 0;
                    return (openEdit(p));
                    // @ts-ignore
                    [formatCurrency,];
                },
            };
            void __VLS_86;
            var __VLS_83;
            var __VLS_84;
            const { default: __VLS_87 } = __VLS_nonNull(__VLS_83.slots);
            // @ts-ignore
            [];
            const __VLS_88 = UiButton || UiButton;
            // @ts-ignore
            const __VLS_89 = __VLS_asFunctionalComponent1(__VLS_88, new {}({
                // @ts-ignore
                ...{ 'onClick': {} },
                // @ts-ignore
                variant: "ghost",
                // @ts-ignore
                size: "sm",
            }));
            const __VLS_90 = __VLS_89({
                ...{ 'onClick': {} },
                variant: "ghost",
                size: "sm",
            }, ...__VLS_functionalComponentArgsRest(__VLS_89));
            let __VLS_93;
            const __VLS_94 = {
                /** @type {typeof __VLS_93.click} */
                onClick: (...[$event]) => {
                    void $event;
                    if (!!(store.value.loading))
                        throw 0;
                    if (!!(store.value.items.length === 0))
                        throw 0;
                    if (!!(filtered.value.length === 0))
                        throw 0;
                    return (askDelete(p));
                    // @ts-ignore
                    [];
                },
            };
            void __VLS_94;
            var __VLS_91;
            var __VLS_92;
            const { default: __VLS_95 } = __VLS_nonNull(__VLS_91.slots);
            // @ts-ignore
            [];
            // @ts-ignore
            [];
        }
    }
    if (filtered.value.length > __VLS_unwrap(pageSize, {})[0]) {
        {
            const { footer: __VLS_96 } = __VLS_nonNull(__VLS_35.slots);
            const __VLS_97 = UiPagination;
            // @ts-ignore
            const __VLS_98 = __VLS_asFunctionalComponent1(__VLS_97, new {}({
                // @ts-ignore
                ...{ 'onChange': {} },
                // @ts-ignore
                page: (__VLS_unwrap(page, {})[0]),
                // @ts-ignore
                totalPages: (__VLS_unwrap(totalPages, {})[0]),
            }));
            const __VLS_99 = __VLS_98({
                ...{ 'onChange': {} },
                page: (__VLS_unwrap(page, {})[0]),
                totalPages: (__VLS_unwrap(totalPages, {})[0]),
            }, ...__VLS_functionalComponentArgsRest(__VLS_98));
            let __VLS_102;
            const __VLS_103 = {
                /** @type {typeof __VLS_102.change} */
                onChange: (onPageChange),
            };
            void __VLS_103;
            var __VLS_100;
            var __VLS_101;
            // @ts-ignore
            [filtered, pageSize, page, totalPages,];
        }
    }
    // @ts-ignore
    [];
    const __VLS_104 = UiModal || UiModal;
    // @ts-ignore
    const __VLS_105 = __VLS_asFunctionalComponent1(__VLS_104, new {}({
        // @ts-ignore
        ...{ 'onClose': {} },
        // @ts-ignore
        open: (__VLS_unwrap(showForm, {})[0]),
        // @ts-ignore
        title: (editingId.value ? 'Editar producto' : 'Nuevo producto'),
    }));
    const __VLS_106 = __VLS_105({
        ...{ 'onClose': {} },
        open: (__VLS_unwrap(showForm, {})[0]),
        title: (editingId.value ? 'Editar producto' : 'Nuevo producto'),
    }, ...__VLS_functionalComponentArgsRest(__VLS_105));
    let __VLS_109;
    const __VLS_110 = {
        /** @type {typeof __VLS_109.close} */
        onClose: (closeForm),
    };
    void __VLS_110;
    var __VLS_107;
    var __VLS_108;
    const { default: __VLS_111 } = __VLS_nonNull(__VLS_107.slots);
    __VLS_asFunctionalElement1(__VLS_intrinsics.form, __VLS_intrinsics.form)({
        ...{ onSubmit: (onSubmit) },
        id: "product-form",
        ...{ class: "form-grid" },
        novalidate: true,
    });
    /** @type {__VLS_StyleScopedClasses['form-grid']} */ ;
    const __VLS_112 = UiInput;
    // @ts-ignore
    const __VLS_113 = __VLS_asFunctionalComponent1(__VLS_112, new {}({
        // @ts-ignore
        modelValue: (form.value.name),
        // @ts-ignore
        label: "Nombre",
        // @ts-ignore
        id: "p-name",
        // @ts-ignore
        error: (fieldErrors.value.name),
        // @ts-ignore
        disabled: (__VLS_unwrap(saving, {})[0]),
    }));
    const __VLS_114 = __VLS_113({
        modelValue: (form.value.name),
        label: "Nombre",
        id: "p-name",
        error: (fieldErrors.value.name),
        disabled: (__VLS_unwrap(saving, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_113));
    const __VLS_117 = UiInput;
    // @ts-ignore
    const __VLS_118 = __VLS_asFunctionalComponent1(__VLS_117, new {}({
        // @ts-ignore
        modelValue: (form.value.category),
        // @ts-ignore
        label: "Categoría",
        // @ts-ignore
        id: "p-category",
        // @ts-ignore
        error: (fieldErrors.value.category),
        // @ts-ignore
        disabled: (__VLS_unwrap(saving, {})[0]),
    }));
    const __VLS_119 = __VLS_118({
        modelValue: (form.value.category),
        label: "Categoría",
        id: "p-category",
        error: (fieldErrors.value.category),
        disabled: (__VLS_unwrap(saving, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_118));
    const __VLS_122 = UiInput;
    // @ts-ignore
    const __VLS_123 = __VLS_asFunctionalComponent1(__VLS_122, new {}({
        // @ts-ignore
        modelValue: (form.value.stock),
        // @ts-ignore
        label: "Stock",
        // @ts-ignore
        id: "p-stock",
        // @ts-ignore
        type: "number",
        // @ts-ignore
        min: (0),
        // @ts-ignore
        step: "1",
        // @ts-ignore
        error: (fieldErrors.value.stock),
        // @ts-ignore
        disabled: (__VLS_unwrap(saving, {})[0]),
    }));
    const __VLS_124 = __VLS_123({
        modelValue: (form.value.stock),
        label: "Stock",
        id: "p-stock",
        type: "number",
        min: (0),
        step: "1",
        error: (fieldErrors.value.stock),
        disabled: (__VLS_unwrap(saving, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_123));
    const __VLS_127 = UiInput;
    // @ts-ignore
    const __VLS_128 = __VLS_asFunctionalComponent1(__VLS_127, new {}({
        // @ts-ignore
        modelValue: (form.value.price),
        // @ts-ignore
        label: "Precio (S/)",
        // @ts-ignore
        id: "p-price",
        // @ts-ignore
        type: "number",
        // @ts-ignore
        min: (0),
        // @ts-ignore
        step: "0.01",
        // @ts-ignore
        error: (fieldErrors.value.price),
        // @ts-ignore
        disabled: (__VLS_unwrap(saving, {})[0]),
    }));
    const __VLS_129 = __VLS_128({
        modelValue: (form.value.price),
        label: "Precio (S/)",
        id: "p-price",
        type: "number",
        min: (0),
        step: "0.01",
        error: (fieldErrors.value.price),
        disabled: (__VLS_unwrap(saving, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_128));
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "form-grid__full" },
    });
    /** @type {__VLS_StyleScopedClasses['form-grid__full']} */ ;
    if (formError.value) {
        const __VLS_132 = UiAlert || UiAlert;
        // @ts-ignore
        const __VLS_133 = __VLS_asFunctionalComponent1(__VLS_132, new {}({
            // @ts-ignore
            variant: "error",
        }));
        const __VLS_134 = __VLS_133({
            variant: "error",
        }, ...__VLS_functionalComponentArgsRest(__VLS_133));
        var __VLS_135;
        const { default: __VLS_137 } = __VLS_nonNull(__VLS_135.slots);
        (formError.value);
        // @ts-ignore
        [showForm, editingId, form, form, form, form, fieldErrors, fieldErrors, fieldErrors, fieldErrors, saving, saving, saving, saving, formError, formError,];
    }
    {
        const { footer: __VLS_138 } = __VLS_nonNull(__VLS_107.slots);
        const __VLS_139 = UiButton || UiButton;
        // @ts-ignore
        const __VLS_140 = __VLS_asFunctionalComponent1(__VLS_139, new {}({
            // @ts-ignore
            ...{ 'onClick': {} },
            // @ts-ignore
            variant: "secondary",
            // @ts-ignore
            disabled: (__VLS_unwrap(saving, {})[0]),
        }));
        const __VLS_141 = __VLS_140({
            ...{ 'onClick': {} },
            variant: "secondary",
            disabled: (__VLS_unwrap(saving, {})[0]),
        }, ...__VLS_functionalComponentArgsRest(__VLS_140));
        let __VLS_144;
        const __VLS_145 = {
            /** @type {typeof __VLS_144.click} */
            onClick: (closeForm),
        };
        void __VLS_145;
        var __VLS_142;
        var __VLS_143;
        const { default: __VLS_146 } = __VLS_nonNull(__VLS_142.slots);
        // @ts-ignore
        [saving,];
        const __VLS_147 = UiButton || UiButton;
        // @ts-ignore
        const __VLS_148 = __VLS_asFunctionalComponent1(__VLS_147, new {}({
            // @ts-ignore
            type: "submit",
            // @ts-ignore
            form: "product-form",
            // @ts-ignore
            loading: (__VLS_unwrap(saving, {})[0]),
            // @ts-ignore
            disabled: (__VLS_unwrap(saving, {})[0]),
        }));
        const __VLS_149 = __VLS_148({
            type: "submit",
            form: "product-form",
            loading: (__VLS_unwrap(saving, {})[0]),
            disabled: (__VLS_unwrap(saving, {})[0]),
        }, ...__VLS_functionalComponentArgsRest(__VLS_148));
        var __VLS_150;
        const { default: __VLS_152 } = __VLS_nonNull(__VLS_150.slots);
        // @ts-ignore
        [saving, saving,];
        // @ts-ignore
        [];
    }
    // @ts-ignore
    [];
    const __VLS_153 = UiConfirmDialog;
    // @ts-ignore
    const __VLS_154 = __VLS_asFunctionalComponent1(__VLS_153, new {}({
        // @ts-ignore
        ...{ 'onConfirm': {} },
        // @ts-ignore
        ...{ 'onCancel': {} },
        // @ts-ignore
        open: (__VLS_unwrap(confirmOpen, {})[0]),
        // @ts-ignore
        title: "Eliminar producto",
        // @ts-ignore
        message: (productToDelete.value ? `¿Eliminar el producto &quot;${productToDelete.value.name}&quot;? Esta acción no se puede deshacer.` : ''),
        // @ts-ignore
        confirmLabel: "Eliminar",
        // @ts-ignore
        variant: "danger",
        // @ts-ignore
        loading: (__VLS_unwrap(deleting, {})[0]),
    }));
    const __VLS_155 = __VLS_154({
        ...{ 'onConfirm': {} },
        ...{ 'onCancel': {} },
        open: (__VLS_unwrap(confirmOpen, {})[0]),
        title: "Eliminar producto",
        message: (productToDelete.value ? `¿Eliminar el producto &quot;${productToDelete.value.name}&quot;? Esta acción no se puede deshacer.` : ''),
        confirmLabel: "Eliminar",
        variant: "danger",
        loading: (__VLS_unwrap(deleting, {})[0]),
    }, ...__VLS_functionalComponentArgsRest(__VLS_154));
    let __VLS_158;
    const __VLS_159 = {
        /** @type {typeof __VLS_158.confirm} */
        onConfirm: (confirmDelete),
    };
    void __VLS_159;
    const __VLS_160 = {
        /** @type {typeof __VLS_158.cancel} */
        onCancel: (cancelDelete),
    };
    void __VLS_160;
    var __VLS_156;
    var __VLS_157;
    // @ts-ignore
    [confirmOpen, productToDelete, productToDelete, deleting,];
    return {};
};
void [__VLS_template];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
