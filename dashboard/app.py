
from pathlib import Path

import streamlit as st
import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import requests


# =========================================================
# CONFIGURATION
# =========================================================

st.set_page_config(
    page_title="AUREN | Battery Intelligence",
    page_icon="🔋",
    layout="wide",
    initial_sidebar_state="expanded"
)

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_PATH = BASE_DIR / "data" / "processed" / "battery_features.csv"

API_URL = "http://127.0.0.1:8000"

FEATURE_COLUMNS = [
    "Cycle",
    "Voltage_Mean",
    "Voltage_Min",
    "Voltage_Max",
    "Voltage_Std",
    "Current_Mean",
    "Current_Min",
    "Current_Max",
    "Current_Std",
    "Temperature_Mean",
    "Temperature_Max",
    "Temperature_Std",
    "Discharge_Duration"
]


# =========================================================
# AUREN DESIGN SYSTEM
# =========================================================

st.markdown("""
<style>

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');

html, body, [class*="css"] {
    font-family: 'DM Sans', sans-serif;
}

.stApp {
    background-color: #0B1120;
    color: #E5EAF3;
}

[data-testid="stSidebar"] {
    background-color: #111B2E;
    border-right: 1px solid #24334A;
}

[data-testid="stSidebar"] * {
    color: #E5EAF3;
}

h1, h2, h3 {
    color: #F1F5F9;
    font-weight: 600;
}

p, label {
    color: #A9B7CC;
}

.metric-card {
    background: linear-gradient(145deg, #17243A, #111C30);
    border: 1px solid #263A56;
    padding: 22px;
    border-radius: 14px;
    min-height: 125px;
}

.metric-label {
    color: #91A4BE;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
}

.metric-value {
    color: #F1F5F9;
    font-size: 29px;
    font-weight: 700;
    margin-top: 10px;
}

.metric-caption {
    color: #7F93AE;
    font-size: 12px;
    margin-top: 5px;
}

.section-heading {
    color: #F1F5F9;
    font-size: 19px;
    font-weight: 600;
    margin-top: 22px;
    margin-bottom: 12px;
}

.small-caption {
    color: #8193AC;
    font-size: 12px;
}

div[data-testid="stButton"] button {
    background: #2563EB;
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
}

div[data-testid="stButton"] button:hover {
    background: #3B82F6;
    color: white;
    border: none;
}

div[data-testid="stSelectbox"] label,
div[data-testid="stNumberInput"] label {
    color: #B7C6DA;
}

hr {
    border-color: #263A56;
}

</style>
""", unsafe_allow_html=True)


# =========================================================
# DATA LOADING
# =========================================================

@st.cache_data
def load_data():
    if not DATA_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found at: {DATA_PATH}"
        )

    data = pd.read_csv(DATA_PATH)

    # Normalize column names
    data.columns = data.columns.str.strip()

    required_columns = [
        "Battery",
        "SOH_percent",
        *FEATURE_COLUMNS
    ]

    missing = [
        column for column in required_columns
        if column not in data.columns
    ]

    if missing:
        raise ValueError(
            f"Missing required dataset columns: {missing}"
        )

    for column in required_columns:
        if column != "Battery":
            data[column] = pd.to_numeric(
                data[column], errors="coerce"
            )

    data = data.dropna(subset=required_columns)

    return data


try:
    df = load_data()

except Exception as error:
    st.error(f"Unable to load battery dataset: {error}")
    st.stop()


# =========================================================
# HELPER FUNCTIONS
# =========================================================

def metric_card(label, value, caption=""):
    st.markdown(
        f"""
        <div class="metric-card">
            <div class="metric-label">{label}</div>
            <div class="metric-value">{value}</div>
            <div class="metric-caption">{caption}</div>
        </div>
        """,
        unsafe_allow_html=True
    )


def style_chart(fig, height=350):
    fig.update_layout(
        height=height,
        template="plotly_dark",
        paper_bgcolor="rgba(0,0,0,0)",
        plot_bgcolor="rgba(0,0,0,0)",
        font=dict(
            family="DM Sans",
            color="#B8C7DC"
        ),
        margin=dict(l=15, r=15, t=45, b=15),
        legend=dict(
            bgcolor="rgba(0,0,0,0)"
        )
    )

    fig.update_xaxes(
        gridcolor="#26364D",
        zerolinecolor="#26364D"
    )

    fig.update_yaxes(
        gridcolor="#26364D",
        zerolinecolor="#26364D"
    )

    return fig


def call_api(endpoint, payload):
    try:
        response = requests.post(
            f"{API_URL}{endpoint}",
            json=payload,
            timeout=30
        )

        response.raise_for_status()

        return response.json()

    except requests.exceptions.ConnectionError:
        st.error(
            "Cannot connect to the AUREN API. "
            "Please start the FastAPI server on port 8000."
        )

    except requests.exceptions.Timeout:
        st.error("The API request timed out.")

    except requests.exceptions.HTTPError:
        st.error(
            f"API returned an error: {response.text}"
        )

    except Exception as error:
        st.error(f"Unexpected error: {error}")

    return None


def battery_payload(row):
    return {
        feature: float(row[feature])
        for feature in FEATURE_COLUMNS
    }


# =========================================================
# SIDEBAR
# =========================================================

with st.sidebar:

    st.markdown("# 🔋 AUREN")

    st.markdown(
        "<div class='small-caption'>"
        "BATTERY INTELLIGENCE PLATFORM"
        "</div>",
        unsafe_allow_html=True
    )

    st.divider()

    page = st.radio(
        "NAVIGATION",
        [
            "Fleet Overview",
            "Battery Analysis",
            "SOH Prediction",
            "Explainability"
        ]
    )

    st.divider()

    st.markdown("**SYSTEM STATUS**")

    st.markdown(
        "<span style='color:#22C55E'>●</span> "
        "Dataset loaded",
        unsafe_allow_html=True
    )

    st.markdown(
        "<div class='small-caption'>"
        "NASA Lithium-Ion Battery Dataset"
        "</div>",
        unsafe_allow_html=True
    )

    st.divider()

    st.caption("AUREN v1.0.0")


# =========================================================
# FLEET OVERVIEW
# =========================================================

if page == "Fleet Overview":

    st.title("Battery Fleet Overview")

    st.markdown(
        "Monitor battery health, degradation patterns "
        "and fleet-level performance."
    )

    total_batteries = df["Battery"].nunique()
    total_records = len(df)
    average_soh = df["SOH_percent"].mean()
    minimum_soh = df["SOH_percent"].min()

    c1, c2, c3, c4 = st.columns(4)

    with c1:
        metric_card(
            "Battery Cells",
            total_batteries,
            "Unique battery units"
        )

    with c2:
        metric_card(
            "Average SOH",
            f"{average_soh:.2f}%",
            "Across all observations"
        )

    with c3:
        metric_card(
            "Minimum SOH",
            f"{minimum_soh:.2f}%",
            "Lowest observed health"
        )

    with c4:
        metric_card(
            "Observations",
            f"{total_records:,}",
            "Recorded battery cycles"
        )

    st.markdown(
        "<div class='section-heading'>"
        "Fleet State of Health"
        "</div>",
        unsafe_allow_html=True
    )

    fig = px.line(
        df.sort_values("Cycle"),
        x="Cycle",
        y="SOH_percent",
        color="Battery",
        markers=False,
        labels={
            "Cycle": "Cycle Number",
            "SOH_percent": "State of Health (%)",
            "Battery": "Battery"
        }
    )

    fig.add_hline(
        y=80,
        line_dash="dash",
        line_color="#F59E0B",
        annotation_text="80% reference"
    )

    st.plotly_chart(
        style_chart(fig, 430),
        use_container_width=True
    )

    left, right = st.columns(2)

    with left:
        st.markdown(
            "<div class='section-heading'>"
            "Average SOH by Battery"
            "</div>",
            unsafe_allow_html=True
        )

        summary = (
            df.groupby("Battery")["SOH_percent"]
            .mean()
            .reset_index()
        )

        fig = px.bar(
            summary,
            x="Battery",
            y="SOH_percent",
            color="Battery",
            text_auto=".2f",
            labels={
                "SOH_percent": "Average SOH (%)"
            }
        )

        st.plotly_chart(
            style_chart(fig, 330),
            use_container_width=True
        )

    with right:
        st.markdown(
            "<div class='section-heading'>"
            "SOH Distribution"
            "</div>",
            unsafe_allow_html=True
        )

        fig = px.box(
            df,
            x="Battery",
            y="SOH_percent",
            color="Battery",
            labels={
                "SOH_percent": "SOH (%)"
            }
        )

        st.plotly_chart(
            style_chart(fig, 330),
            use_container_width=True
        )

    st.markdown(
        "<div class='section-heading'>"
        "Battery Summary"
        "</div>",
        unsafe_allow_html=True
    )

    summary_table = (
        df.groupby("Battery")
        .agg(
            Total_Records=("Cycle", "count"),
            Initial_SOH=("SOH_percent", "first"),
            Final_SOH=("SOH_percent", "last"),
            Minimum_SOH=("SOH_percent", "min"),
            Average_SOH=("SOH_percent", "mean")
        )
        .reset_index()
    )

    st.dataframe(
        summary_table.round(2),
        use_container_width=True,
        hide_index=True
    )


# =========================================================
# BATTERY ANALYSIS
# =========================================================

elif page == "Battery Analysis":

    st.title("Individual Battery Analysis")

    selected_battery = st.selectbox(
        "Select Battery",
        sorted(df["Battery"].unique())
    )

    battery_df = (
        df[df["Battery"] == selected_battery]
        .sort_values("Cycle")
    )

    latest = battery_df.iloc[-1]

    c1, c2, c3 = st.columns(3)

    with c1:
        metric_card(
            "Latest SOH",
            f"{latest['SOH_percent']:.2f}%",
            selected_battery
        )

    with c2:
        metric_card(
            "Current Cycle",
            int(latest["Cycle"]),
            "Last recorded cycle"
        )

    with c3:
        metric_card(
            "Voltage Mean",
            f"{latest['Voltage_Mean']:.3f} V",
            "Latest observation"
        )

    st.markdown(
        "<div class='section-heading'>"
        "Battery Health Trajectory"
        "</div>",
        unsafe_allow_html=True
    )

    fig = px.line(
        battery_df,
        x="Cycle",
        y="SOH_percent",
        markers=True,
        labels={
            "Cycle": "Cycle Number",
            "SOH_percent": "SOH (%)"
        }
    )

    fig.add_hline(
        y=80,
        line_dash="dash",
        line_color="#F59E0B"
    )

    st.plotly_chart(
        style_chart(fig, 380),
        use_container_width=True
    )

    left, right = st.columns(2)

    with left:

        st.markdown("#### Voltage Trend")

        fig = go.Figure()

        fig.add_trace(
            go.Scatter(
                x=battery_df["Cycle"],
                y=battery_df["Voltage_Mean"],
                mode="lines",
                name="Mean Voltage"
            )
        )

        fig.update_layout(
            xaxis_title="Cycle",
            yaxis_title="Voltage (V)"
        )

        st.plotly_chart(
            style_chart(fig, 320),
            use_container_width=True
        )

    with right:

        st.markdown("#### Temperature Trend")

        fig = go.Figure()

        fig.add_trace(
            go.Scatter(
                x=battery_df["Cycle"],
                y=battery_df["Temperature_Mean"],
                mode="lines",
                name="Mean Temperature"
            )
        )

        fig.update_layout(
            xaxis_title="Cycle",
            yaxis_title="Temperature"
        )

        st.plotly_chart(
            style_chart(fig, 320),
            use_container_width=True
        )

    st.markdown("#### Battery Observations")

    st.dataframe(
        battery_df,
        use_container_width=True,
        hide_index=True
    )


# =========================================================
# SOH PREDICTION
# =========================================================

elif page == "SOH Prediction":

    st.title("AI-Powered SOH Prediction")

    st.markdown(
        "Submit battery operating measurements to estimate "
        "the battery's State of Health."
    )

    st.info(
        "Enter values using the same units and feature "
        "definitions used during model training."
    )

    selected_battery = st.selectbox(
        "Use an existing battery observation",
        sorted(df["Battery"].unique()),
        key="prediction_battery"
    )

    battery_df = df[
        df["Battery"] == selected_battery
    ].sort_values("Cycle")

    selected_index = st.selectbox(
        "Select recorded observation",
        battery_df.index.tolist(),
        format_func=lambda index: (
            f"Cycle {int(df.loc[index, 'Cycle'])}"
        )
    )

    selected_row = df.loc[selected_index]

    if st.button(
        "Load Selected Battery Measurements",
        use_container_width=True
    ):
        st.session_state["prediction_values"] = (
            battery_payload(selected_row)
        )

    default_values = st.session_state.get(
        "prediction_values",
        battery_payload(selected_row)
    )

    with st.form("prediction_form"):

        st.markdown("### Battery Input Parameters")

        input_values = {}

        cols = st.columns(3)

        for index, feature in enumerate(FEATURE_COLUMNS):

            with cols[index % 3]:

                input_values[feature] = st.number_input(
                    feature.replace("_", " "),
                    value=float(default_values[feature]),
                    format="%.5f",
                    key=f"input_{feature}"
                )

        submitted = st.form_submit_button(
            "Predict Battery SOH",
            use_container_width=True
        )

    if submitted:

        result = call_api(
            "/predict",
            input_values
        )

        if result is not None:

            predicted_soh = result.get("predicted_soh")

            if predicted_soh is not None:

                st.success("Prediction completed successfully.")

                st.markdown(
                    "<div class='section-heading'>"
                    "Prediction Result"
                    "</div>",
                    unsafe_allow_html=True
                )

                metric_card(
                    "Predicted State of Health",
                    f"{float(predicted_soh):.2f}%",
                    result.get("model", "Extra Trees Regressor")
                )

                if predicted_soh < 80:
                    st.warning(
                        "The predicted SOH is below the "
                        "80% reference threshold."
                    )
                else:
                    st.info(
                        "The predicted SOH is above the "
                        "80% reference threshold."
                    )

                st.caption(
                    "This is a model estimate based on "
                    "experimental battery data, not a certified "
                    "battery diagnostic."
                )

            else:
                st.error(
                    "The API response did not contain "
                    "'predicted_soh'."
                )


# =========================================================
# EXPLAINABILITY
# =========================================================

elif page == "Explainability":

    st.title("Model Explainability")

    st.markdown(
        "Understand how individual battery measurements "
        "contribute to the model's SOH prediction."
    )

    selected_battery = st.selectbox(
        "Select Battery",
        sorted(df["Battery"].unique()),
        key="explain_battery"
    )

    battery_df = df[
        df["Battery"] == selected_battery
    ].sort_values("Cycle")

    selected_index = st.selectbox(
        "Select Observation",
        battery_df.index.tolist(),
        format_func=lambda index: (
            f"Cycle {int(df.loc[index, 'Cycle'])}"
        ),
        key="explain_cycle"
    )

    selected_row = df.loc[selected_index]

    st.markdown("#### Selected Battery Measurements")

    st.dataframe(
        pd.DataFrame(
            [battery_payload(selected_row)]
        ).round(5),
        use_container_width=True,
        hide_index=True
    )

    if st.button(
        "Generate SHAP Explanation",
        use_container_width=True
    ):

        payload = battery_payload(selected_row)

        result = call_api(
            "/explain",
            payload
        )

        if result is not None:

            predicted_soh = result.get("predicted_soh")
            base_value = result.get("base_value")
            contributions = result.get(
                "feature_contributions", {}
            )

            if predicted_soh is not None:

                c1, c2 = st.columns(2)

                with c1:
                    metric_card(
                        "Predicted SOH",
                        f"{float(predicted_soh):.2f}%"
                    )

                with c2:
                    if base_value is not None:
                        metric_card(
                            "Base Value",
                            f"{float(base_value):.2f}%"
                        )

            if contributions:

                contribution_df = pd.DataFrame(
                    [
                        {
                            "Feature": feature,
                            "Contribution": float(value)
                        }
                        for feature, value
                        in contributions.items()
                    ]
                )

                contribution_df = (
                    contribution_df
                    .sort_values(
                        "Contribution",
                        key=lambda values: values.abs()
                    )
                )

                st.markdown("#### Feature Contributions")

                fig = px.bar(
                    contribution_df,
                    x="Contribution",
                    y="Feature",
                    orientation="h",
                    color="Contribution",
                    color_continuous_scale=[
                        "#EF4444",
                        "#64748B",
                        "#22C55E"
                    ],
                    labels={
                        "Contribution": "SHAP Contribution"
                    }
                )

                st.plotly_chart(
                    style_chart(fig, 480),
                    use_container_width=True
                )

                st.caption(
                    "Positive SHAP values push the prediction "
                    "higher; negative values push it lower, "
                    "relative to the model's baseline."
                )

                st.dataframe(
                    contribution_df.sort_values(
                        "Contribution",
                        key=lambda values: values.abs(),
                        ascending=False
                    ).round(5),
                    use_container_width=True,
                    hide_index=True
                )

            else:
                st.warning(
                    "No feature contributions were returned "
                    "by the explainability endpoint."
                )


# =========================================================
# FOOTER
# =========================================================

st.divider()

st.markdown(
    """
    <div style="text-align:center; color:#71839D;
                font-size:12px; padding:10px;">
        AUREN · Battery Intelligence Platform<br>
        Understand. Predict. Preserve.<br>
        Research prototype using NASA lithium-ion battery
        experimental data.
    </div>
    """,
    unsafe_allow_html=True
)
