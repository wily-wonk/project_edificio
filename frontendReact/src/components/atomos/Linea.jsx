import styled from "styled-components";

export const Linea = styled.div`
    background-color: ${({ theme }) => theme.color2};
    height: 2px;
    border-radius: 15px;
    margin: 20px 0;
    position: relative;
    text-align: center;
    
    span {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background-color: ${({ theme }) => theme.bgcards || theme.bg};
        padding: 0 15px;
        color: ${({ theme }) => theme.colorsubtitlecard || theme.color2};
        font-weight: 700;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
    }
`;