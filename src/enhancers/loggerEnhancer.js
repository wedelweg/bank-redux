export const loggerEnhancer = ({getState}) => (next) => (action) => {
    console.log(`type: ${action.type}, payload: ${action.payload}`);
    console.log(getState())
    const result = next(action)
    return next(action);
}