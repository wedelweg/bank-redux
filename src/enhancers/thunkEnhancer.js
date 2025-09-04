export const thunkEnhancer = ({ getState, dispatch }) => next => action => {
    if (typeof action === "function") {
        // если передали функцию — вызываем её
        return action(dispatch, getState);
    }
    // если передали обычный объект — отправляем дальше по цепочке
    return next(action);
};
