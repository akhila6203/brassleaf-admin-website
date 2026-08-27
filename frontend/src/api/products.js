import client from './client';

/* =========================================================
   ADMIN PRODUCT API
========================================================= */

export const getProducts =
  (params) =>
    client.get(
      '/admin/products',
      {
        params,
      }
    );

export const getProduct =
  (id) =>
    client.get(
      `/admin/products/${id}`
    );

export const createProduct =
  (data) =>
    client.post(
      '/admin/products',
      data
    );

export const updateProduct =
  (id, data) =>
    client.put(
      `/admin/products/${id}`,
      data
    );

export const deleteProduct =
  (id) =>
    client.delete(
      `/admin/products/${id}`
    );

export const updateVariation =
  (
    productId,
    variationId,
    data
  ) =>
    client.patch(
      `/admin/products/${productId}/variations/${variationId}`,
      data
    );
    
    
    
    // import client from './client';

// export const getProducts = (params) => client.get('/products', { params });
// export const getProduct = (id) => client.get(`/products/${id}`);
// export const createProduct = (data) => client.post('/products', data);
// export const updateProduct = (id, data) => client.put(`/products/${id}`, data);
// export const deleteProduct = (id) => client.delete(`/products/${id}`);
// export const updateVariation = (productId, variationId, data) =>
//   client.patch(`/products/${productId}/variations/${variationId}`, data);
